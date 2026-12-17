java -cp build/packaged/main com.atsj.survey.cli.RemediationAncestryDemo build/lineage/finished.entry "$(sha256sum build/lineage/finished.entry | cut -d' ' -f1)" "$(sha256sum build/lineage/root.entry | cut -d' ' -f1)" 2 build/ancestry/complete > build/ancestry/result.txt
cat build/ancestry/result.txt
python3 ../day-052/setup/verify-walk.py build/lineage/root.entry build/lineage/active.entry build/lineage/finished.entry build/ancestry/result.txt
