java -cp build/packaged/main com.atsj.survey.cli.RemediationSessionDemo build/session/root build/session/mixed.tsv REVIEW-47 2 conflict > build/session/conflict.txt
cat build/session/conflict.txt
python3 ../day-047/setup/verify-session.py conflict build/session/conflict.txt
java -cp build/packaged/main com.atsj.survey.cli.RemediationSessionDemo build/session/root build/session/mixed.tsv REVIEW-47 2 duplicate > build/session/duplicate.txt
cat build/session/duplicate.txt
python3 ../day-047/setup/verify-session.py duplicate build/session/duplicate.txt
java -cp build/packaged/main com.atsj.survey.cli.RemediationSessionDemo build/session/root build/session/mixed.tsv REVIEW-47 2 foreign > build/session/foreign.txt
cat build/session/foreign.txt
python3 ../day-047/setup/verify-session.py foreign build/session/foreign.txt
java -cp build/packaged/main com.atsj.survey.cli.RemediationSessionDemo build/session/root build/session/mixed.tsv REVIEW-47 2 unknown > build/session/unknown.txt
cat build/session/unknown.txt
python3 ../day-047/setup/verify-session.py unknown build/session/unknown.txt
java -cp build/packaged/main com.atsj.survey.cli.RemediationSessionDemo build/session/root build/session/mixed.tsv REVIEW-47 2 backdated > build/session/backdated.txt
cat build/session/backdated.txt
python3 ../day-047/setup/verify-session.py backdated build/session/backdated.txt
