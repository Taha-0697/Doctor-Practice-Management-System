#!/usr/bin/env bash
bad=$(find apps packages -type f \( -name '*.ts' -o -name '*.tsx' \) \
  -not -path '*/node_modules/*' -not -path '*/.next/*' \
  -not -path '*/migrations/*' -not -name '*.d.ts' \
  | xargs wc -l | awk '$1 > 50 && $2 != "total"')
if [ -n "$bad" ]; then
  echo "Files over 50 lines:"
  echo "$bad"
  exit 1
fi
echo "All files within 50 lines"
