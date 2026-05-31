// The "tools" the agent is allowed to call. Each has a JSON-schema definition
// (sent to the model) and an implementation (run when the model asks for it).

export const toolSchemas = [
  {
    type: "function" as const,
    function: {
      name: "get_current_time",
      description: "Get the current date and time in ISO format.",
      parameters: { type: "object", properties: {}, required: [] },
    },
  },
  {
    type: "function" as const,
    function: {
      name: "calculate",
      description: "Evaluate a basic arithmetic expression, e.g. '12 * (3 + 4)'.",
      parameters: {
        type: "object",
        properties: { expression: { type: "string", description: "Arithmetic only." } },
        required: ["expression"],
      },
    },
  },
  {
    type: "function" as const,
    function: {
      name: "lookup_faq",
      description: "Look up a short answer from the company FAQ by topic.",
      parameters: {
        type: "object",
        properties: {
          topic: { type: "string", enum: ["pricing", "support_hours", "refunds"] },
        },
        required: ["topic"],
      },
    },
  },
];

const FAQ: Record<string, string> = {
  pricing: "Plans start at $0 (free) and $20/month (pro).",
  support_hours: "Support is available Mon-Fri, 9am-6pm Eastern.",
  refunds: "Refunds are available within 30 days of purchase.",
};

// Demo-only calculator: allow digits, operators, parentheses, spaces, decimals.
function safeCalculate(expr: string): string {
  if (!/^[0-9+\-*/().\s]+$/.test(expr)) return "Error: invalid characters.";
  try {
    // eslint-disable-next-line no-new-func
    const result = Function(`"use strict"; return (${expr});`)();
    return String(result);
  } catch {
    return "Error: could not evaluate.";
  }
}

export async function runTool(name: string, args: any): Promise<string> {
  switch (name) {
    case "get_current_time":
      return new Date().toISOString();
    case "calculate":
      return safeCalculate(String(args.expression ?? ""));
    case "lookup_faq":
      return FAQ[args.topic] ?? "No FAQ entry for that topic.";
    default:
      return `Unknown tool: ${name}`;
  }
}
