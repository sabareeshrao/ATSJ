mktemp -d "${TMPDIR:-/tmp}/atsj-day54.XXXXXX" > build/day54-audit/workspace-root.txt
work=$(cat build/day54-audit/workspace-root.txt); mkdir "$work/workspace A" "$work/workspace B"
project=$(pwd); work=$(cat build/day54-audit/workspace-root.txt); cd /tmp && sh "$project/../day-054/setup/run-operator-acceptance.sh" "$project/build/dist/atsj-manifest.jar" "$work/workspace A"
project=$(pwd); work=$(cat build/day54-audit/workspace-root.txt); cd /tmp && sh "$project/../day-054/setup/run-operator-acceptance.sh" "$project/build/dist/atsj-manifest.jar" "$work/workspace B"
