import { auth } from "@clerk/nextjs/server";
import { db } from "@/lib/prisma"; // Your prisma client
import { GoogleGenerativeAI } from "@google/generative-ai";

// Initialize the Google AI Client
const genAI = new GoogleGenerativeAI(process.env.GOOGLE_AI_API_KEY || "");

export const runtime = "edge";

export async function POST(req) {
  try {
    // 1. Get the authenticated user's ID from Clerk
    const { userId } = auth();
    if (!userId) {
      return new Response("Unauthorized", { status: 401 });
    }

    // 2. Get the user's chat messages from the request
    const { messages } = await req.json();
    
    // Get the last user message
    const lastUserMessage = messages[messages.length - 1]?.content;
    if (!lastUserMessage) {
      return new Response("Missing message", { status: 400 });
    }

    // 3. Fetch the user's financial data from Prisma
    const userTransactions = await db.transaction.findMany({
      where: { userId },
      orderBy: { date: "desc" },
      take: 50, // Get the last 50 transactions
    });

    const userAccounts = await db.account.findMany({
      where: { userId },
    });

    // 4. Create the "System Prompt"
    const systemPrompt = `
      You are an expert financial assistant. You are friendly, helpful, and concise.
      You will be given a user's question and a JSON object containing their recent transactions and accounts.
      Your job is to answer the user's question based *only* on the data provided.
      Do not make up any information. If the answer isn't in the data, say so.

      Here is the user's financial data:
      
      Accounts:
      ${JSON.stringify(userAccounts)}

      Transactions:
      ${JSON.stringify(userTransactions)}
    `;

    // 5. Call the Google AI (Gemini) API
    const model = genAI.getGenerativeModel({
      model: "gemini-1.5-flash",
      systemInstruction: systemPrompt,
    });

    // We only need to send the last message as the prompt,
    // since the model has the system instructions.
    const result = await model.generateContentStream(lastUserMessage);

    // 6. Manually create a streaming response (No Vercel AI SDK)
    const stream = new ReadableStream({
      async start(controller) {
        const encoder = new TextEncoder();
        for await (const chunk of result.stream) {
          const text = chunk.text();
          if (text) {
            controller.enqueue(encoder.encode(text));
          }
        }
        controller.close();
      },
    });

    // 7. Return the native stream
    return new Response(stream, {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
      },
    });

  } catch (error) {
    console.error("Error in chat API:", error);
    return new Response("Internal Server Error", { status: 500 });
  }
}