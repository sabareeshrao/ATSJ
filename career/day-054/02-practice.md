# Independent practice
- Rebuild using the runbook and record the actual test inventory, assertion count, JAR class count and exit statuses. Explain why none of these gives branch coverage.
- Locate M01 and identify the NaN marker. Create the incomplete log using setup/04-missing-evidence.sh line 1, execute line 2 separately, predict the rejection, then execute line 3 against the real log. Retain both results.
- Run two independent empty-workspace acceptances. Compare all three entry files and the CSV using setup/06-compare-guard.sh. Explain why identical content hashes do not authenticate the operator.
- Attempt the guarded rerun without clearing workspace A. Check exit 2 and verify the retained SHA-256 checks. Identify what would have been lost if the script blindly removed the directory.
- Use the matrix to distinguish regression checks, local CLI end-to-end checks and code coverage. Document one unverified deployment concern. Do not self-mark mastery without independently completing the evidence.
