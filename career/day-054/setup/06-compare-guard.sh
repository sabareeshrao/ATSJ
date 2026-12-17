work=$(cat build/day54-audit/workspace-root.txt); diff -r "$work/workspace A/operator/entries" "$work/workspace B/operator/entries" && echo 'Three exact lineage files identical across independent workspaces'
work=$(cat build/day54-audit/workspace-root.txt); cmp "$work/workspace A/operator/audit.csv" "$work/workspace B/operator/audit.csv" && echo 'Audit CSV bytes identical across independent workspaces'
work=$(cat build/day54-audit/workspace-root.txt); (cd "$work/workspace A" && sha256sum operator/entries/*.entry operator/audit.csv) > build/day54-audit/published-before.txt
project=$(pwd); work=$(cat build/day54-audit/workspace-root.txt); cd /tmp && sh "$project/../day-054/setup/run-operator-acceptance.sh" "$project/build/dist/atsj-manifest.jar" "$work/workspace A"
project=$(pwd); work=$(cat build/day54-audit/workspace-root.txt); (cd "$work/workspace A" && sha256sum -c "$project/build/day54-audit/published-before.txt")
