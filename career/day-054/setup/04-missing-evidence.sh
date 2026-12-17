sed '/^PASS NaN latitude -> INVALID_LATITUDE$/d' build/day54-audit/regression.txt > build/day54-audit/incomplete-regression.txt
python3 ../day-054/setup/audit-core.py . build/day54-audit/incomplete-regression.txt build/day54-audit/archive.txt build/day54-audit/visibility.txt
python3 ../day-054/setup/audit-core.py . build/day54-audit/regression.txt build/day54-audit/archive.txt build/day54-audit/visibility.txt
