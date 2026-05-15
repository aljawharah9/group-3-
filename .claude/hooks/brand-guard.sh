#!/usr/bin/env bash
# ---------------------------------------------------------------------
# brand-guard.sh — Customer's Way Back PostToolUse guard.
# Non-blocking: warns (exit 0) when an edited site file breaks the
# brand rules in RULES.md. Reads the hook JSON payload from stdin.
# ---------------------------------------------------------------------
set -u

payload="$(cat)"

# Extract the edited file path from the hook JSON (python3 if present,
# else a tolerant grep fallback). Never fail the tool call on parse.
file=""
if command -v python3 >/dev/null 2>&1; then
  file="$(printf '%s' "$payload" | python3 -c \
    'import sys,json
try:
    d=json.load(sys.stdin)
    print(d.get("tool_input",{}).get("file_path","") or "")
except Exception:
    print("")' 2>/dev/null)"
fi
if [ -z "$file" ]; then
  file="$(printf '%s' "$payload" | grep -o '"file_path"[ ]*:[ ]*"[^"]*"' \
    | head -n1 | sed 's/.*"file_path"[ ]*:[ ]*"//; s/"$//')"
fi

# Only inspect site source files that actually exist.
case "$file" in
  *.html|*.css|*.js) ;;
  *) exit 0 ;;
esac
[ -f "$file" ] || exit 0

warnings=()

# Forbidden e-commerce wording (EN + AR).
if grep -nEi 'add to cart|shop now|buy now|checkout|اشترِ الآن|أضف إلى السلة|سلة التسوق|إتمام الدفع' "$file" >/dev/null 2>&1; then
  warnings+=("e-commerce wording found (this is a dashboard, not a store) — see RULES.md §5")
fi

# Calling a one-time buyer "loyal".
if grep -nEi 'loyal customer|عميل وفيّ|عميل مخلص' "$file" >/dev/null 2>&1; then
  warnings+=("a one-time buyer is being called 'loyal' — forbidden by RULES.md §1.")
fi

# RTL / lang must stay on index.html.
case "$file" in
  *index.html)
    grep -q 'dir="rtl"' "$file" || warnings+=("index.html is missing dir=\"rtl\" — site must stay Arabic RTL.")
    grep -q 'lang="ar"' "$file" || warnings+=("index.html is missing lang=\"ar\".")
    ;;
esac

if [ "${#warnings[@]}" -gt 0 ]; then
  echo "──────────────────────────────────────────────"
  echo " brand-guard: review needed in $file"
  for w in "${warnings[@]}"; do echo "  • $w"; done
  echo " (non-blocking — fix to keep the build competition-ready)"
  echo "──────────────────────────────────────────────"
fi

exit 0
