window.DEEPRESEARCH_DATA={
  "revision": "atsj-resume-demo-001",
  "palette": {
    "REST APIs": "#79bf9c",
    "Web mapping": "#64a9df",
    "Microservices": "#71b7e8",
    "Serverless imagery pipeline": "#e6b26c",
    "Performance optimization": "#c9b0e5"
  },
  "descriptions": {
    "REST APIs": "REST APIs",
    "Web mapping": "Web mapping",
    "Microservices": "Microservices",
    "Serverless imagery pipeline": "Serverless imagery pipeline",
    "Performance optimization": "Performance optimization"
  },
  "layerPalette": {
    "Java source": "#79bf9c",
    "React source": "#64a9df",
    "Container configuration": "#71b7e8",
    "Orchestration plan": "#a3a8f1",
    "Cloud storage": "#e6b26c",
    "Serverless Java": "#edaa76",
    "NoSQL metadata": "#e9c17f",
    "Database access pattern": "#c9b0e5",
    "Refactored Java source": "#b0cda4"
  },
  "layerDescriptions": {
    "Java source": "IntelliJ IDEA / SurveyController.java",
    "React source": "React / SurveyMap.jsx",
    "Container configuration": "Docker Desktop / Images",
    "Orchestration plan": "Kubernetes / Workloads",
    "Cloud storage": "AWS S3 / Objects",
    "Serverless Java": "AWS Lambda / Function code",
    "NoSQL metadata": "AWS DynamoDB / Explore items",
    "Database access pattern": "DynamoDB / Access pattern comparison",
    "Refactored Java source": "IntelliJ IDEA / ImageryRepository.java"
  },
  "manifest": {
    "services/survey-api/src/main/java/com/atsj/SurveyController.java": {
      "primary": "REST APIs",
      "layer": "Java source",
      "blocks": [
        {
          "start": 1,
          "end": 14,
          "name": "Expose aerial survey metadata",
          "domain": "REST APIs",
          "kind": "method",
          "comment": "Expose aerial survey metadata",
          "anchor": "Résumé-based demo · 09:00",
          "status": "Illustrative scenario",
          "lessonId": "ATSJ-R001"
        }
      ]
    },
    "mapping-ui/src/SurveyMap.jsx": {
      "primary": "Web mapping",
      "layer": "React source",
      "blocks": [
        {
          "start": 1,
          "end": 15,
          "name": "Display the survey on a map",
          "domain": "Web mapping",
          "kind": "method",
          "comment": "Display the survey on a map",
          "anchor": "Résumé-based demo · 09:15",
          "status": "Illustrative scenario",
          "lessonId": "ATSJ-R002"
        }
      ]
    },
    "services/survey-api/Dockerfile": {
      "primary": "Microservices",
      "layer": "Container configuration",
      "blocks": [
        {
          "start": 1,
          "end": 5,
          "name": "Containerize the survey API",
          "domain": "Microservices",
          "kind": "method",
          "comment": "Containerize the survey API",
          "anchor": "Résumé-based demo · 09:30",
          "status": "Illustrative scenario",
          "lessonId": "ATSJ-R003"
        }
      ]
    },
    "deploy/survey-api.yaml": {
      "primary": "Microservices",
      "layer": "Orchestration plan",
      "blocks": [
        {
          "start": 1,
          "end": 17,
          "name": "Scale the survey API independently",
          "domain": "Microservices",
          "kind": "method",
          "comment": "Scale the survey API independently",
          "anchor": "Résumé-based demo · 09:45",
          "status": "Illustrative scenario",
          "lessonId": "ATSJ-R004"
        }
      ]
    },
    "cloud/s3-upload.json": {
      "primary": "Serverless imagery pipeline",
      "layer": "Cloud storage",
      "blocks": [
        {
          "start": 1,
          "end": 6,
          "name": "Receive an aerial imagery object",
          "domain": "Serverless imagery pipeline",
          "kind": "method",
          "comment": "Receive an aerial imagery object",
          "anchor": "Résumé-based demo · 10:00",
          "status": "Illustrative scenario",
          "lessonId": "ATSJ-R005"
        }
      ]
    },
    "cloud/worker/src/main/java/com/atsj/ImageEventHandler.java": {
      "primary": "Serverless imagery pipeline",
      "layer": "Serverless Java",
      "blocks": [
        {
          "start": 1,
          "end": 21,
          "name": "Extract metadata from the imagery event",
          "domain": "Serverless imagery pipeline",
          "kind": "method",
          "comment": "Extract metadata from the imagery event",
          "anchor": "Résumé-based demo · 10:15",
          "status": "Illustrative scenario",
          "lessonId": "ATSJ-R006"
        }
      ]
    },
    "cloud/dynamodb-item.json": {
      "primary": "Serverless imagery pipeline",
      "layer": "NoSQL metadata",
      "blocks": [
        {
          "start": 1,
          "end": 10,
          "name": "Store searchable imagery metadata",
          "domain": "Serverless imagery pipeline",
          "kind": "method",
          "comment": "Store searchable imagery metadata",
          "anchor": "Résumé-based demo · 10:30",
          "status": "Illustrative scenario",
          "lessonId": "ATSJ-R007"
        }
      ]
    },
    "performance/imagery-index.json": {
      "primary": "Performance optimization",
      "layer": "Database access pattern",
      "blocks": [
        {
          "start": 1,
          "end": 6,
          "name": "Replace a scan with a keyed query",
          "domain": "Performance optimization",
          "kind": "method",
          "comment": "Replace a scan with a keyed query",
          "anchor": "Résumé-based demo · 10:45",
          "status": "Illustrative scenario",
          "lessonId": "ATSJ-R008"
        }
      ]
    },
    "services/survey-api/src/main/java/com/atsj/ImageryRepository.java": {
      "primary": "Performance optimization",
      "layer": "Refactored Java source",
      "blocks": [
        {
          "start": 1,
          "end": 19,
          "name": "Refactor the data access code",
          "domain": "Performance optimization",
          "kind": "method",
          "comment": "Refactor the data access code",
          "anchor": "Résumé-based demo · 11:00",
          "status": "Illustrative scenario",
          "lessonId": "ATSJ-R009"
        }
      ]
    }
  },
  "sections": [
    [
      "01 · Java REST APIs",
      [
        "REST APIs"
      ]
    ],
    [
      "02 · React mapping interface",
      [
        "Web mapping"
      ]
    ],
    [
      "03 · Microservices & containers",
      [
        "Microservices"
      ]
    ],
    [
      "04 · AWS imagery pipeline",
      [
        "Serverless imagery pipeline"
      ]
    ],
    [
      "05 · Performance engineering",
      [
        "Performance optimization"
      ]
    ]
  ],
  "phases": [
    {
      "name": "01 · Java REST APIs",
      "ids": [
        "services/survey-api/src/main/java/com/atsj/SurveyController.java#L1-L14"
      ]
    },
    {
      "name": "02 · React mapping interface",
      "ids": [
        "mapping-ui/src/SurveyMap.jsx#L1-L15"
      ]
    },
    {
      "name": "03 · Microservices & containers",
      "ids": [
        "services/survey-api/Dockerfile#L1-L5",
        "deploy/survey-api.yaml#L1-L17"
      ]
    },
    {
      "name": "04 · AWS imagery pipeline",
      "ids": [
        "cloud/s3-upload.json#L1-L6",
        "cloud/worker/src/main/java/com/atsj/ImageEventHandler.java#L1-L21",
        "cloud/dynamodb-item.json#L1-L10"
      ]
    },
    {
      "name": "05 · Performance engineering",
      "ids": [
        "performance/imagery-index.json#L1-L6",
        "services/survey-api/src/main/java/com/atsj/ImageryRepository.java#L1-L19"
      ]
    }
  ],
  "edges": [
    {
      "from": "services/survey-api/src/main/java/com/atsj/SurveyController.java#L1-L14",
      "to": "mapping-ui/src/SurveyMap.jsx#L1-L15",
      "evidence": "Related steps in the proposed aerial survey application workflow.",
      "kind": "workflow",
      "confidence": "high"
    },
    {
      "from": "mapping-ui/src/SurveyMap.jsx#L1-L15",
      "to": "services/survey-api/Dockerfile#L1-L5",
      "evidence": "Related steps in the proposed aerial survey application workflow.",
      "kind": "workflow",
      "confidence": "high"
    },
    {
      "from": "services/survey-api/Dockerfile#L1-L5",
      "to": "deploy/survey-api.yaml#L1-L17",
      "evidence": "Related steps in the proposed aerial survey application workflow.",
      "kind": "workflow",
      "confidence": "high"
    },
    {
      "from": "deploy/survey-api.yaml#L1-L17",
      "to": "cloud/s3-upload.json#L1-L6",
      "evidence": "Related steps in the proposed aerial survey application workflow.",
      "kind": "workflow",
      "confidence": "high"
    },
    {
      "from": "cloud/s3-upload.json#L1-L6",
      "to": "cloud/worker/src/main/java/com/atsj/ImageEventHandler.java#L1-L21",
      "evidence": "Related steps in the proposed aerial survey application workflow.",
      "kind": "workflow",
      "confidence": "high"
    },
    {
      "from": "cloud/worker/src/main/java/com/atsj/ImageEventHandler.java#L1-L21",
      "to": "cloud/dynamodb-item.json#L1-L10",
      "evidence": "Related steps in the proposed aerial survey application workflow.",
      "kind": "workflow",
      "confidence": "high"
    },
    {
      "from": "cloud/dynamodb-item.json#L1-L10",
      "to": "performance/imagery-index.json#L1-L6",
      "evidence": "Related steps in the proposed aerial survey application workflow.",
      "kind": "workflow",
      "confidence": "high"
    },
    {
      "from": "performance/imagery-index.json#L1-L6",
      "to": "services/survey-api/src/main/java/com/atsj/ImageryRepository.java#L1-L19",
      "evidence": "Related steps in the proposed aerial survey application workflow.",
      "kind": "workflow",
      "confidence": "high"
    }
  ],
  "events": [
    "file:services/survey-api/src/main/java/com/atsj/SurveyController.java",
    "services/survey-api/src/main/java/com/atsj/SurveyController.java#L1-L14",
    "file:mapping-ui/src/SurveyMap.jsx",
    "mapping-ui/src/SurveyMap.jsx#L1-L15",
    "file:services/survey-api/Dockerfile",
    "services/survey-api/Dockerfile#L1-L5",
    "file:deploy/survey-api.yaml",
    "deploy/survey-api.yaml#L1-L17",
    "file:cloud/s3-upload.json",
    "cloud/s3-upload.json#L1-L6",
    "file:cloud/worker/src/main/java/com/atsj/ImageEventHandler.java",
    "cloud/worker/src/main/java/com/atsj/ImageEventHandler.java#L1-L21",
    "file:cloud/dynamodb-item.json",
    "cloud/dynamodb-item.json#L1-L10",
    "file:performance/imagery-index.json",
    "performance/imagery-index.json#L1-L6",
    "file:services/survey-api/src/main/java/com/atsj/ImageryRepository.java",
    "services/survey-api/src/main/java/com/atsj/ImageryRepository.java#L1-L19"
  ],
  "previousReplayEvents": [
    "file:services/survey-api/src/main/java/com/atsj/SurveyController.java",
    "services/survey-api/src/main/java/com/atsj/SurveyController.java#L1-L14",
    "file:mapping-ui/src/SurveyMap.jsx",
    "mapping-ui/src/SurveyMap.jsx#L1-L15",
    "file:services/survey-api/Dockerfile",
    "services/survey-api/Dockerfile#L1-L5",
    "file:deploy/survey-api.yaml",
    "deploy/survey-api.yaml#L1-L17",
    "file:cloud/s3-upload.json",
    "cloud/s3-upload.json#L1-L6",
    "file:cloud/worker/src/main/java/com/atsj/ImageEventHandler.java",
    "cloud/worker/src/main/java/com/atsj/ImageEventHandler.java#L1-L21",
    "file:cloud/dynamodb-item.json",
    "cloud/dynamodb-item.json#L1-L10",
    "file:performance/imagery-index.json",
    "performance/imagery-index.json#L1-L6",
    "file:services/survey-api/src/main/java/com/atsj/ImageryRepository.java",
    "services/survey-api/src/main/java/com/atsj/ImageryRepository.java#L1-L19"
  ],
  "legacyReplayEvents": {},
  "legacyIdMap": {},
  "replayVersion": 4,
  "audit": {
    "files": 9,
    "blocks": 9,
    "steps": 18
  },
  "topics": [
    {
      "title": "IntelliJ IDEA — Expose aerial survey metadata",
      "startStep": 2,
      "id": "services/survey-api/src/main/java/com/atsj/SurveyController.java#L1-L14"
    },
    {
      "title": "React — Display the survey on a map",
      "startStep": 4,
      "id": "mapping-ui/src/SurveyMap.jsx#L1-L15"
    },
    {
      "title": "Docker Desktop — Containerize the survey API",
      "startStep": 6,
      "id": "services/survey-api/Dockerfile#L1-L5"
    },
    {
      "title": "Kubernetes — Scale the survey API independently",
      "startStep": 8,
      "id": "deploy/survey-api.yaml#L1-L17"
    },
    {
      "title": "AWS S3 — Receive an aerial imagery object",
      "startStep": 10,
      "id": "cloud/s3-upload.json#L1-L6"
    },
    {
      "title": "AWS Lambda — Extract metadata from the imagery event",
      "startStep": 12,
      "id": "cloud/worker/src/main/java/com/atsj/ImageEventHandler.java#L1-L21"
    },
    {
      "title": "AWS DynamoDB — Store searchable imagery metadata",
      "startStep": 14,
      "id": "cloud/dynamodb-item.json#L1-L10"
    },
    {
      "title": "Database indexing — Replace a scan with a keyed query",
      "startStep": 16,
      "id": "performance/imagery-index.json#L1-L6"
    },
    {
      "title": "Code refactoring — Refactor the data access code",
      "startStep": 18,
      "id": "services/survey-api/src/main/java/com/atsj/ImageryRepository.java#L1-L19"
    }
  ]
};
