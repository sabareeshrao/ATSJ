window.ATSJ_COMMUNICATIONS={
  "people": {
    "lead": {
      "name": "Arjun Kumar",
      "role": "Engineering Lead",
      "initial": "AK",
      "color": "#6264a7"
    },
    "senior": {
      "name": "Priya Reddy",
      "role": "Senior Java Developer",
      "initial": "PR",
      "color": "#287a86"
    },
    "qa": {
      "name": "Rahul Mehta",
      "role": "QA Engineer",
      "initial": "RM",
      "color": "#a16c35"
    },
    "devops": {
      "name": "Kiran Rao",
      "role": "DevOps and Cloud Engineer",
      "initial": "KR",
      "color": "#3474a8"
    },
    "analyst": {
      "name": "Sneha Iyer",
      "role": "Business Analyst",
      "initial": "SI",
      "color": "#9a5284"
    },
    "manager": {
      "name": "Anil Verma",
      "role": "Project Manager",
      "initial": "AV",
      "color": "#576482"
    },
    "backend": {
      "name": "Vikram Sharma",
      "role": "Backend Developer",
      "initial": "VS",
      "color": "#39745d"
    },
    "frontend": {
      "name": "Neha Patel",
      "role": "React Developer",
      "initial": "NP",
      "color": "#477ab0"
    },
    "you": {
      "name": "You",
      "role": "Graduate Software Developer",
      "initial": "YOU",
      "color": "#64748b"
    }
  },
  "messages": [
    {
      "id": "COM-001",
      "day": 1,
      "step": 1,
      "time": "09:00",
      "channel": "Teams",
      "from": "lead",
      "subject": "Engineering channel",
      "body": "Good morning and welcome to the team. Today is about getting your local Java workspace ready. Priya will be your technical point of contact.",
      "to": "Engineering team",
      "relatedAction": "Start your first working day"
    },
    {
      "id": "COM-002",
      "day": 1,
      "step": 1,
      "time": "09:00",
      "channel": "Meetings",
      "from": "lead",
      "subject": "09:00 onboarding meeting",
      "body": "Attendees: Arjun, Priya, and you.\nAgenda: team introduction, local development setup, first-day acceptance criteria.\nDecision: start with a small standalone Java diagnostic. No cloud access is needed.",
      "to": "Engineering team",
      "relatedAction": "Start your first working day"
    },
    {
      "id": "COM-003",
      "day": 1,
      "step": 3,
      "time": "09:20",
      "channel": "Teams",
      "from": "analyst",
      "subject": "Platform overview",
      "body": "Our users work with survey imagery and associated metadata. Start by understanding how data moves from storage to processing and the web map.",
      "to": "Engineering team",
      "relatedAction": "Understand the aerial survey platform"
    },
    {
      "id": "COM-004",
      "day": 1,
      "step": 7,
      "time": "10:05",
      "channel": "Outlook",
      "from": "devops",
      "subject": "Development environment checklist",
      "body": "Hi,\nPlease verify java and javac before changing PATH. Use JDK 21 for this workspace. If the IDE and terminal disagree, compare their configured SDK and executable locations.\nThanks,\nKiran",
      "to": "You; CC: Priya",
      "relatedAction": "Inspect the existing development environment"
    },
    {
      "id": "COM-005",
      "day": 1,
      "step": 13,
      "time": "11:20",
      "channel": "Teams",
      "from": "senior",
      "subject": "IDE setup",
      "body": "Create a plain Java project first. Do not add Maven or Spring Boot until the basic compile and run flow is clear.",
      "to": "Engineering team",
      "relatedAction": "Create an IntelliJ Java project"
    },
    {
      "id": "COM-006",
      "day": 1,
      "step": 19,
      "time": "13:15",
      "channel": "Teams",
      "from": "you",
      "subject": "First diagnostic",
      "body": "I have the initial workspace steps and will implement the diagnostic class. I will compare the terminal output with the IDE run configuration.",
      "to": "Engineering team",
      "relatedAction": "Write the first executable Java class"
    },
    {
      "id": "COM-007",
      "day": 1,
      "step": 25,
      "time": "14:40",
      "channel": "Teams",
      "from": "senior",
      "subject": "Debugging guidance",
      "body": "If the launcher cannot find the class, check the compiled filename and classpath before reinstalling Java. Reproduce the exact error, then correct one thing at a time.",
      "to": "Engineering team",
      "relatedAction": "Reproduce a class-name failure and fix it"
    },
    {
      "id": "COM-008",
      "day": 1,
      "step": 31,
      "time": "17:00",
      "channel": "Outlook",
      "from": "you",
      "subject": "Day 001 status",
      "body": "Hi Arjun,\nThe reference diagnostic compiles and runs. The class-name failure has a reproducible correction. My local setup and independent exercise still need verification.\nTomorrow: model the survey data with Java variables.\nRegards,\nGraduate Developer",
      "to": "Arjun; CC: Priya",
      "relatedAction": "Record the first-day handover"
    },
    {
      "id": "COM-009",
      "day": 2,
      "step": 33,
      "time": "09:00",
      "channel": "Meetings",
      "from": "lead",
      "subject": "09:00 stand-up",
      "body": "Yesterday: diagnostic and toolchain setup.\nToday: typed survey information.\nBlockers: local practice verification remains pending.\nDecision: use sample records, no database integration yet.",
      "to": "Engineering team",
      "relatedAction": "Review the next survey diagnostic requirement"
    },
    {
      "id": "COM-010",
      "day": 2,
      "step": 33,
      "time": "09:00",
      "channel": "Teams",
      "from": "lead",
      "subject": "Day 002 assignment",
      "body": "Please replace the hardcoded diagnostic messages with typed survey fields. Include the identifier, image count, total bytes, coordinates and review status.",
      "to": "Engineering team",
      "relatedAction": "Review the next survey diagnostic requirement"
    },
    {
      "id": "COM-011",
      "day": 2,
      "step": 35,
      "time": "09:25",
      "channel": "Teams",
      "from": "analyst",
      "subject": "Data requirements",
      "body": "A survey may contain more than 2 GB of imagery. Do not assume its total byte count fits into a 32-bit integer. Keep identifiers as text.",
      "to": "Engineering team",
      "relatedAction": "Choose types from actual data requirements"
    },
    {
      "id": "COM-012",
      "day": 2,
      "step": 41,
      "time": "11:25",
      "channel": "Teams",
      "from": "backend",
      "subject": "Average file size",
      "body": "Check the average image size calculation. Integer division can silently discard the fractional part. Show the expected precision in the output.",
      "to": "Engineering team",
      "relatedAction": "Compile and verify survey information"
    },
    {
      "id": "COM-013",
      "day": 2,
      "step": 45,
      "time": "13:20",
      "channel": "Outlook",
      "from": "qa",
      "subject": "Missing count and numeric edge cases",
      "body": "Hi,\nPlease distinguish an unknown image count from a known zero. Also demonstrate what happens when a numeric value is narrowed or an invalid identifier is parsed as an integer.\nThanks,\nRahul",
      "to": "You; CC: Priya",
      "relatedAction": "Distinguish missing data from a zero count"
    },
    {
      "id": "COM-014",
      "day": 2,
      "step": 53,
      "time": "15:20",
      "channel": "Teams",
      "from": "senior",
      "subject": "Review of conversion checks",
      "body": "Keep the experiments in a separate class so the survey details program stays readable. Do not leave deliberately invalid source in the build.",
      "to": "Engineering team",
      "relatedAction": "Run the conversion checks and compare outputs"
    },
    {
      "id": "COM-015",
      "day": 2,
      "step": 57,
      "time": "17:00",
      "channel": "Outlook",
      "from": "you",
      "subject": "Day 002 status",
      "body": "Hi Arjun,\nSurveyDetails and SurveyTypeChecks are available. Reference runs demonstrate data types, numeric conversion, overflow and invalid parsing. Independent local practice remains pending.\nNext: survey metadata validation.\nRegards,\nGraduate Developer",
      "to": "Arjun; CC: Priya",
      "relatedAction": "Record the delivered work and next assignment"
    },
    {
      "id": "COM-016",
      "day": 3,
      "step": 59,
      "time": "09:00",
      "channel": "Meetings",
      "from": "lead",
      "subject": "09:00 daily stand-up",
      "body": "Attendees: engineering and QA.\nYesterday: typed survey details.\nToday: implement ATSJ-003 validation; QA will provide boundary cases.\nDecision: deliver a readable plain Java validator and evidence of checks.",
      "to": "Engineering team",
      "relatedAction": "Review the survey metadata validation assignment"
    },
    {
      "id": "COM-017",
      "day": 3,
      "step": 59,
      "time": "09:00",
      "channel": "Teams",
      "from": "lead",
      "subject": "ATSJ-003 assigned",
      "body": "Good morning. Please validate the survey count, total imagery bytes and coordinates before accepting a record. Return a clear error code for the first invalid field.",
      "to": "Engineering team",
      "relatedAction": "Review the survey metadata validation assignment"
    },
    {
      "id": "COM-018",
      "day": 3,
      "step": 59,
      "time": "09:00",
      "channel": "Outlook",
      "from": "analyst",
      "subject": "ATSJ-003 acceptance criteria",
      "body": "Hi,\nImage count must be greater than zero. Total bytes must be nonnegative. Latitude must be between -90 and 90 and longitude between -180 and 180, both inclusive. Please provide test evidence before handover.\nRegards,\nSneha",
      "to": "You; CC: Arjun, Rahul",
      "relatedAction": "Review the survey metadata validation assignment"
    },
    {
      "id": "COM-019",
      "day": 3,
      "step": 61,
      "time": "09:35",
      "channel": "Teams",
      "from": "senior",
      "subject": "Arithmetic guard",
      "body": "Before calculating an average, guard against a zero count. Pay attention to integer division and grouping of operators.",
      "to": "Engineering team",
      "relatedAction": "Calculate image averages and guard division"
    },
    {
      "id": "COM-020",
      "day": 3,
      "step": 63,
      "time": "10:10",
      "channel": "Teams",
      "from": "qa",
      "subject": "Boundary checks",
      "body": "I will check exactly -90 and 90 for latitude, -180 and 180 for longitude, and values just outside those ranges. Inclusive endpoints must pass.",
      "to": "Engineering team",
      "relatedAction": "Translate acceptance rules into boolean comparisons"
    },
    {
      "id": "COM-021",
      "day": 3,
      "step": 65,
      "time": "10:45",
      "channel": "Teams",
      "from": "senior",
      "subject": "Boolean conditions",
      "body": "Use && or || intentionally. A short-circuit guard can prevent evaluating a division when the count is zero. Keep validation readable.",
      "to": "Engineering team",
      "relatedAction": "Use short-circuit guards safely"
    },
    {
      "id": "COM-022",
      "day": 3,
      "step": 68,
      "time": "11:15",
      "channel": "Teams",
      "from": "you",
      "subject": "First implementation",
      "body": "The initial boolean validator is ready for a reference run. I will retain the draft so we can reproduce any issues.",
      "to": "Engineering team",
      "relatedAction": "Implement the first validator draft"
    },
    {
      "id": "COM-023",
      "day": 3,
      "step": 70,
      "time": "11:45",
      "channel": "Teams",
      "from": "qa",
      "subject": "QA defect ATSJ-003-A",
      "body": "Reproduced: count=120, bytes=3500000000, latitude=NaN, longitude=78.4867. Expected invalid; actual true. Please investigate non-finite coordinates.",
      "to": "Engineering team",
      "relatedAction": "Reproduce the unexpected NaN result"
    },
    {
      "id": "COM-024",
      "day": 3,
      "step": 71,
      "time": "13:15",
      "channel": "Outlook",
      "from": "qa",
      "subject": "QA defect and revised acceptance checks",
      "body": "Hi,\nThe draft accepts NaN latitude. Please reject non-finite coordinates for both axes, retain inclusive endpoints, and add regression coverage. The draft should remain available for reproduction.\nThanks,\nRahul",
      "to": "You; CC: Priya, Arjun",
      "relatedAction": "Review QA feedback and refine the acceptance criteria"
    },
    {
      "id": "COM-025",
      "day": 3,
      "step": 73,
      "time": "13:45",
      "channel": "Teams",
      "from": "senior",
      "subject": "Code review guidance",
      "body": "NaN comparisons with < and > are false. Negating an out-of-range expression is therefore insufficient. Check Double.isFinite first, then use explicit error branches.",
      "to": "Engineering team",
      "relatedAction": "Choose explicit conditional branches and error codes"
    },
    {
      "id": "COM-026",
      "day": 3,
      "step": 76,
      "time": "14:15",
      "channel": "Teams",
      "from": "you",
      "subject": "Implementation update",
      "body": "The corrected validator checks finite coordinates and returns the first error code. I am adding regression cases for the original defect and boundaries.",
      "to": "Engineering team",
      "relatedAction": "Implement the corrected validator and guarded average"
    },
    {
      "id": "COM-027",
      "day": 3,
      "step": 80,
      "time": "15:30",
      "channel": "Teams",
      "from": "qa",
      "subject": "Reference regression result",
      "body": "The reference test harness passed all 12 checks, including NaN latitude, infinite longitude, boundary coordinates and average guards. Please preserve the output in the verification notes.",
      "to": "Engineering team",
      "relatedAction": "Execute the complete regression checks"
    },
    {
      "id": "COM-028",
      "day": 3,
      "step": 81,
      "time": "16:15",
      "channel": "Meetings",
      "from": "lead",
      "subject": "16:15 review and next steps",
      "body": "Review: corrected validation behavior and reference regression output.\nAction: complete independent checks for additional non-finite values and error priority.\nNext assignment: process multiple survey records with loops.",
      "to": "Engineering team",
      "relatedAction": "Complete the independent validation assignment"
    },
    {
      "id": "COM-029",
      "day": 3,
      "step": 83,
      "time": "17:00",
      "channel": "Outlook",
      "from": "you",
      "subject": "Day 003 handover — ATSJ-003",
      "body": "Hi Arjun,\nThe draft issue is reproducible and the corrected validator is available. The reference run passed 12 checks. I have recorded the evidence; additional independent practice is pending.\nNext: batch validation and loops.\nRegards,\nGraduate Developer",
      "to": "Arjun; CC: Priya, Rahul",
      "relatedAction": "Share the end-of-day status and next assignment"
    }
  ]
};
