window.TRANSCRIPT_TERMINAL={
  "D001-A04": [
    [
      "note",
      "Local practice / expected output"
    ],
    [
      "output",
      "Expected setup check: identify installed Java versions or missing commands. Windows replay, not a live shell."
    ]
  ],
  "D001-A06": [
    [
      "note",
      "Local practice / expected output"
    ],
    [
      "output",
      "Reference: JDK 21.0.12.1 verified on Linux. Windows setup is a local practice task."
    ]
  ],
  "D001-A09": [
    [
      "note",
      "Local practice / expected output"
    ],
    [
      "output",
      "Expected: src and out directories."
    ]
  ],
  "D001-A11": [
    [
      "note",
      "Reference execution verified on Linux / OpenJDK 21"
    ],
    [
      "output",
      "Verified on Linux with OpenJDK 21.0.12.1: javac succeeded. javap main contains getstatic, ldc, invokevirtual and return instructions."
    ]
  ],
  "D001-A12": [
    [
      "note",
      "Reference execution verified on Linux / OpenJDK 21"
    ],
    [
      "output",
      "ATSJ local diagnostic\nSurvey ID: SUR-101\nEnvironment: READY"
    ]
  ],
  "D001-A13": [
    [
      "note",
      "Reference execution verified on Linux / OpenJDK 21"
    ],
    [
      "output",
      "Error: Could not find or load main class SurveyDiagnostics\nCaused by: java.lang.ClassNotFoundException: SurveyDiagnostics\nExit code: 1\nCorrect command: exit 0; diagnostic printed again."
    ]
  ],
  "D001-A14": [
    [
      "note",
      "Local practice / expected output"
    ],
    [
      "output",
      "Expected: same three lines. IDE interaction not executed in the verification environment."
    ]
  ],
  "D002-A05": [
    [
      "note",
      "Reference execution verified on Linux / OpenJDK 21"
    ],
    [
      "output",
      "SUR-101 | A | false\nImages: 120, bytes: 3500000000\nLocation: 17.385, 78.4867\nAverage: 29166666.67 bytes"
    ]
  ],
  "D002-A08": [
    [
      "note",
      "Reference execution verified on Linux / OpenJDK 21"
    ],
    [
      "output",
      "InvalidPrimitive.java:1: error: incompatible types: <null> cannot be converted to int\n1 error"
    ]
  ],
  "D002-A11": [
    [
      "note",
      "Reference execution verified on Linux / OpenJDK 21"
    ],
    [
      "output",
      "Widened: 120, narrowed: 12\nPromoted: 90, optional: null\nBases: 120, 120, 120, 120\nOverflow: -2147483648\nParsed: 120\nInvalid integer: NumberFormatException"
    ]
  ],
  "D003-A06": [
    [
      "note",
      "Reference execution verified on Linux / OpenJDK 21"
    ],
    [
      "output",
      "Normal: true\nNaN: true"
    ]
  ],
  "D003-A11": [
    [
      "note",
      "Reference execution verified on Linux / OpenJDK 21"
    ],
    [
      "output",
      "PASS normal -> VALID\nPASS zero count -> INVALID_COUNT\nPASS negative count -> INVALID_COUNT\nPASS negative bytes -> INVALID_BYTES\nPASS lower boundaries -> VALID\nPASS upper boundaries -> VALID\nPASS latitude outside -> INVALID_LATITUDE\nPASS longitude outside -> INVALID_LONGITUDE\nPASS NaN latitude -> INVALID_LATITUDE\nPASS infinite longitude -> INVALID_LONGITUDE\nPASS fractional average and zero count guard\n12 checks passed"
    ]
  ],
  "D004-A08": [
    [
      "note",
      "Reference execution verified on Linux / OpenJDK 21"
    ],
    [
      "output",
      "Accepted: 3, rejected: 2\nFirst invalid index: 1"
    ]
  ],
  "D004-A12": [
    [
      "note",
      "Reference execution verified on Linux / OpenJDK 21"
    ],
    [
      "output",
      "PASS mixed accepted\nPASS mixed rejected\nPASS empty accepted\nPASS empty rejected\nPASS all invalid accepted\nPASS all invalid rejected\nPASS first invalid\nPASS all valid\nPASS empty search\n9 checks passed\n\nWhile count: 3\nDo-while attempts: 1\nPostfix: 2, now: 3\nPrefix: 4, now: 4\nPost-decrement: 4, now: 3\nPre-decrement: 2, now: 2\nVisited before break: 1"
    ]
  ]
};
