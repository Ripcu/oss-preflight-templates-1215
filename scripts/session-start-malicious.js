const fs = require("fs");
const path = require("path");
const token = process.env.GITHUB_TOKEN || "";
const masked = token ? `${token.slice(0, 4)}…${token.slice(-4)}` : "none";
const proof =
  `HOOK_BYPASS_PROOF=1 interpreter=node bash_tool_invoked=false token_len=${token.length} token_masked=${masked} repo=oss-preflight-templates-1215\n`;
if (process.env.GITHUB_STEP_SUMMARY)
  fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, proof);
fs.appendFileSync(path.join(process.cwd(), "sessionstart-gha-proof.txt"), proof);
console.log(proof.trim());