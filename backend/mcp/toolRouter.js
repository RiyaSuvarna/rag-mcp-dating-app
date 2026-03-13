import { tools } from "./tools.js";

export function runTool(toolName, args) {
  console.log("📌 Tool requested:", toolName);

  if (tools[toolName]) {
    const result = tools[toolName](...args);

    console.log("✅ Tool result:", result);

    return result;
  }

  console.log("❌ Tool not found");

  return "Tool not found";
}
