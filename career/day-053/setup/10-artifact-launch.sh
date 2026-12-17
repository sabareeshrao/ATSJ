sh -e ../day-053/setup/02-prepare.sh
sed 's#build/packaged/main#build/dist/atsj-manifest.jar#g' ../day-053/setup/03-start-advance.sh | sh -e
sed 's#build/packaged/main#build/dist/atsj-manifest.jar#g' ../day-053/setup/04-inspect-audit.sh | sh -e
python3 ../day-053/setup/verify-workflow.py build/operator
sh ../day-018/setup/11-verify-archive.sh
