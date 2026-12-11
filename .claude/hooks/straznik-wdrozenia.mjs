// PreToolUse (Bash): wdrożenie na serwer produkcyjny tylko za zgodą Dawida.
// Bez pytania: --dry-run, status, --cel <katalog lokalny>. Pozostałe wywołania wdrozenie.sh: „ask”.
let dane = "";
process.stdin.on("data", (c) => (dane += c));
process.stdin.on("end", () => {
  let cmd = "";
  try { cmd = JSON.parse(dane).tool_input?.command ?? ""; } catch { process.exit(0); }
  const dotyczy = /wdrozenie(\.sh)?\b|npm run wdrozenie/.test(cmd) || /rsync[^|;&]*chmal:.*domains\//.test(cmd);
  if (!dotyczy) process.exit(0);
  const bezpieczne = /--dry-run/.test(cmd) || /\bstatus\b/.test(cmd) || /--cel\s+\S+/.test(cmd) || /--help|-h\b/.test(cmd);
  if (bezpieczne && !/rsync[^|;&]*chmal:/.test(cmd)) process.exit(0);
  console.log(JSON.stringify({
    hookSpecificOutput: {
      hookEventName: "PreToolUse",
      permissionDecision: "ask",
      permissionDecisionReason: "Wdrożenie albo zapis na serwerze produkcyjnym chmal: tylko za zgodą Dawida.",
    },
  }));
});
