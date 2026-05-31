# AI Agent — Tool Calling (TypeScript)

A minimal **AI agent** that demonstrates **agent patterns**: the model is given a set
of tools (functions), decides which to call, runs them, and uses the results to answer.
Built in **TypeScript** with the OpenAI API.

> Learning/demo project. Small and readable on purpose.

## What it demonstrates
- **OpenAI tool-calling** (function calling) with JSON-schema tool definitions
- A real **agent loop**: model → tool call → result → model → final answer
- Three example tools: `get_current_time`, `calculate`, and `lookup_faq`
- Clean separation of tool *schemas* (sent to the model) and tool *implementations*

## Stack
TypeScript · OpenAI (`gpt-4o-mini`)

## Setup & run
1. `cp .env.example .env` and add your `OPENAI_API_KEY`
2. `npm install`
3. `npm run agent -- "What's 15% of 240, and what are your support hours?"`

You'll see the agent call `calculate` and `lookup_faq`, then combine the results.

## Files
| File | What it does |
|------|--------------|
| `src/tools.ts` | Tool schemas + implementations |
| `src/agent.ts` | The agent loop |

## Ideas to extend
- Add a tool that queries a database or the Supabase pgvector demo
- Stream responses; add memory across turns
- Wrap the tools as an MCP (Model Context Protocol) server
