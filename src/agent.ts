// A minimal agent loop: the model receives the user's request plus the list of
// available tools. If it decides to call a tool, we run it, feed the result back,
// and let the model continue until it produces a final answer.
import OpenAI from "openai";
import "dotenv/config";
import { toolSchemas, runTool } from "./tools.js";

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY! });

export async function runAgent(userMessage: string): Promise<string> {
  const messages: any[] = [
    {
      role: "system",
      content:
        "You are a helpful assistant. Use the provided tools when they help. " +
        "Think step by step and call tools as needed before answering.",
    },
    { role: "user", content: userMessage },
  ];

  // Allow a few rounds of tool calls before giving up.
  for (let step = 0; step < 5; step++) {
    const res = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      temperature: 0,
      messages,
      tools: toolSchemas,
    });

    const msg = res.choices[0].message;
    messages.push(msg);

    if (!msg.tool_calls || msg.tool_calls.length === 0) {
      return msg.content ?? "";
    }

    for (const call of msg.tool_calls) {
      const args = JSON.parse(call.function.arguments || "{}");
      const result = await runTool(call.function.name, args);
      console.log(`  [tool] ${call.function.name}(${call.function.arguments}) -> ${result}`);
      messages.push({ role: "tool", tool_call_id: call.id, content: result });
    }
  }
  return "Stopped after too many tool calls.";
}

const q = process.argv.slice(2).join(" ") ||
  "What's 15% of 240, and what are your support hours?";
console.log(`\nUser: ${q}\n`);
runAgent(q).then((a) => console.log(`\nAgent: ${a}\n`));
