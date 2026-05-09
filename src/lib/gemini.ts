import { GoogleGenAI, Type } from "@google/genai";
import { Transaction } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function getBudgetingInsights(transactions: Transaction[], userName: string) {
  if (transactions.length === 0) {
    return [
      "Welcome to WalletWatch! Start tracking your daily expenses to get personalized insights.",
      "A healthy budget starts with consistent tracking—try adding your first transaction today.",
      "Stay proactive by setting a monthly savings goal right away."
    ];
  }

  const summary = transactions.reduce((acc, t) => {
    const amount = t.type === 'expense' ? -t.amount : t.amount;
    acc.total += amount;
    if (t.type === 'expense') {
      acc.categories[t.category] = (acc.categories[t.category] || 0) + t.amount;
      acc.totalExpenses += t.amount;
    }
    return acc;
  }, { total: 0, totalExpenses: 0, categories: {} as Record<string, number> });

  const prompt = `
    User Name: ${userName}
    Recent Transactions Summary:
    - Total Balance: ${summary.total}
    - Total Expenses: ${summary.totalExpenses}
    - Top Spending Categories: ${Object.entries(summary.categories)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3)
      .map(([cat, val]) => `${cat}: ${val}`)
      .join(', ')}

    Based on this data, provide 3 short, personalized, and actionable financial tips for ${userName} to save money or manage their budget better. 
    Keep each tip under 15 words.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: { type: Type.STRING }
        }
      }
    });

    return JSON.parse(response.text || "[]");
  } catch (error) {
    console.error("AI Insight Error:", error);
    return [
      "Track your expenses daily to avoid small leaks in your budget.",
      "Prioritize essential spending over luxury items this week.",
      "Consider setting aside 20% of your income for long-term savings."
    ];
  }
}
