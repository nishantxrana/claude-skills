#!/bin/bash
# compile and audit every tailored .tex; copy PDF next to it when the check passes
SC="/c/Users/NISHAN~1.RAN/AppData/Local/Temp/claude/332ee069219a63e0/35ed8403-f495-474f-9ec0-ab411319e35e/scratchpad"
RUN="${JSCAN_RUN:?set JSCAN_RUN to this scan name, e.g. Nishant_Top50_Roles_verified_2026-11-30_1627}"   # per-scan folder named like its Excel
T="/c/Users/nishant.rana/Code/Search/TailoredResume/$RUN"
: > "$SC/compile.log"
for f in "$T"/*.tex; do
  b=$(basename "$f" .tex)
  mkdir -p "$SC/b/$b"
  res=$(resumectl check "$f" --outdir "$SC/b/$b" --final 2>&1 | grep -E "^RESULT|FAIL|WARN" | tr '\n' ' ')
  pdf=$(ls "$SC/b/$b"/*.pdf 2>/dev/null | head -1)
  if [ -n "$pdf" ]; then cp "$pdf" "$T/$b.pdf"; fi
  echo "$b | $res" >> "$SC/compile.log"
done
echo DONE >> "$SC/compile.log"
