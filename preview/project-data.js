window.DEEPRESEARCH_DATA={
  "revision": "atsj-application-preview-003",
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
          "anchor": "Application preview · 09:00",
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
          "anchor": "Application preview · 09:15",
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
          "anchor": "Application preview · 09:30",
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
          "anchor": "Application preview · 09:45",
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
          "anchor": "Application preview · 10:00",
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
          "anchor": "Application preview · 10:15",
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
          "anchor": "Application preview · 10:30",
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
          "anchor": "Application preview · 10:45",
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
          "anchor": "Application preview · 11:00",
          "status": "Illustrative scenario",
          "lessonId": "ATSJ-R009"
        }
      ]
    },
    "services/survey-api/src/main/java/com/atsj/SurveyLookup.java": {
      "primary": "REST APIs",
      "layer": "Java source",
      "blocks": [
        {
          "start": 1,
          "end": 8,
          "name": "Validate the requested survey ID",
          "domain": "REST APIs",
          "kind": "method",
          "comment": "Validate the requested survey ID",
          "anchor": "Day 1 · 09:15",
          "status": "Illustrative training action",
          "lessonId": "ATSJ-D1-01"
        }
      ]
    },
    "services/survey-api/src/main/java/com/atsj/SurveyDetailController.java": {
      "primary": "REST APIs",
      "layer": "Java source",
      "blocks": [
        {
          "start": 1,
          "end": 15,
          "name": "Return 400 or 404 for invalid or missing surveys",
          "domain": "REST APIs",
          "kind": "method",
          "comment": "Return 400 or 404 for invalid or missing surveys",
          "anchor": "Day 1 · 10:45",
          "status": "Illustrative training action",
          "lessonId": "ATSJ-D1-02"
        }
      ]
    },
    "services/survey-api/src/test/java/com/atsj/SurveyDetailControllerTest.java": {
      "primary": "REST APIs",
      "layer": "Java source",
      "blocks": [
        {
          "start": 1,
          "end": 9,
          "name": "Add regression tests for API responses",
          "domain": "REST APIs",
          "kind": "method",
          "comment": "Add regression tests for API responses",
          "anchor": "Day 1 · 13:30",
          "status": "Illustrative training action",
          "lessonId": "ATSJ-D1-03"
        }
      ]
    },
    "mapping-ui/src/SurveyStatus.jsx": {
      "primary": "Web mapping",
      "layer": "React source",
      "blocks": [
        {
          "start": 1,
          "end": 16,
          "name": "Connect map selection to survey details",
          "domain": "Web mapping",
          "kind": "method",
          "comment": "Connect map selection to survey details",
          "anchor": "Day 1 · 15:30",
          "status": "Illustrative training action",
          "lessonId": "ATSJ-D1-04"
        }
      ]
    },
    "cloud/day02-object.json": {
      "primary": "Serverless imagery pipeline",
      "layer": "Cloud storage",
      "blocks": [
        {
          "start": 1,
          "end": 1,
          "name": "Inspect a newly uploaded survey image",
          "domain": "Serverless imagery pipeline",
          "kind": "method",
          "comment": "Inspect a newly uploaded survey image",
          "anchor": "Day 2 · 09:15",
          "status": "Illustrative training action",
          "lessonId": "ATSJ-D2-01"
        }
      ]
    },
    "cloud/worker/src/main/java/com/atsj/ImageKey.java": {
      "primary": "Serverless imagery pipeline",
      "layer": "Serverless Java",
      "blocks": [
        {
          "start": 1,
          "end": 10,
          "name": "Reject malformed imagery event keys",
          "domain": "Serverless imagery pipeline",
          "kind": "method",
          "comment": "Reject malformed imagery event keys",
          "anchor": "Day 2 · 10:45",
          "status": "Illustrative training action",
          "lessonId": "ATSJ-D2-02"
        }
      ]
    },
    "cloud/worker/src/main/java/com/atsj/MetadataWriter.java": {
      "primary": "Serverless imagery pipeline",
      "layer": "Serverless Java",
      "blocks": [
        {
          "start": 1,
          "end": 19,
          "name": "Prevent duplicate upload registration",
          "domain": "Serverless imagery pipeline",
          "kind": "method",
          "comment": "Prevent duplicate upload registration",
          "anchor": "Day 2 · 13:30",
          "status": "Illustrative training action",
          "lessonId": "ATSJ-D2-03"
        }
      ]
    },
    "cloud/day02-items.json": {
      "primary": "Serverless imagery pipeline",
      "layer": "NoSQL metadata",
      "blocks": [
        {
          "start": 1,
          "end": 1,
          "name": "Verify the resulting metadata item",
          "domain": "Serverless imagery pipeline",
          "kind": "method",
          "comment": "Verify the resulting metadata item",
          "anchor": "Day 2 · 15:30",
          "status": "Illustrative training action",
          "lessonId": "ATSJ-D2-04"
        }
      ]
    },
    "services/imagery-worker/src/main/java/com/atsj/ProcessingStatus.java": {
      "primary": "Microservices",
      "layer": "Java source",
      "blocks": [
        {
          "start": 1,
          "end": 12,
          "name": "Define imagery state transitions",
          "domain": "Microservices",
          "kind": "method",
          "comment": "Define imagery state transitions",
          "anchor": "Day 3 · 09:15",
          "status": "Illustrative training action",
          "lessonId": "ATSJ-D3-01"
        }
      ]
    },
    "services/imagery-worker/src/main/java/com/atsj/ProcessingStore.java": {
      "primary": "Microservices",
      "layer": "Java source",
      "blocks": [
        {
          "start": 1,
          "end": 18,
          "name": "Claim one image with a conditional update",
          "domain": "Microservices",
          "kind": "method",
          "comment": "Claim one image with a conditional update",
          "anchor": "Day 3 · 10:45",
          "status": "Illustrative training action",
          "lessonId": "ATSJ-D3-02"
        }
      ]
    },
    "services/imagery-worker/Dockerfile": {
      "primary": "Microservices",
      "layer": "Container configuration",
      "blocks": [
        {
          "start": 1,
          "end": 4,
          "name": "Package the worker separately from the API",
          "domain": "Microservices",
          "kind": "method",
          "comment": "Package the worker separately from the API",
          "anchor": "Day 3 · 13:30",
          "status": "Illustrative training action",
          "lessonId": "ATSJ-D3-03"
        }
      ]
    },
    "deploy/imagery-worker.yaml": {
      "primary": "Microservices",
      "layer": "Orchestration plan",
      "blocks": [
        {
          "start": 1,
          "end": 18,
          "name": "Define independent worker replicas",
          "domain": "Microservices",
          "kind": "method",
          "comment": "Define independent worker replicas",
          "anchor": "Day 3 · 15:30",
          "status": "Illustrative training action",
          "lessonId": "ATSJ-D3-04"
        }
      ]
    },
    "cloud/day04-processing-state.json": {
      "primary": "Serverless imagery pipeline",
      "layer": "NoSQL metadata",
      "blocks": [
        {
          "start": 1,
          "end": 1,
          "name": "Inspect the simulated worker outcomes",
          "domain": "Serverless imagery pipeline",
          "kind": "method",
          "comment": "Inspect the simulated worker outcomes",
          "anchor": "Day 4 · 09:15",
          "status": "Illustrative training action",
          "lessonId": "ATSJ-D4-01"
        }
      ]
    },
    "services/survey-api/src/main/java/com/atsj/ImageryController.java": {
      "primary": "REST APIs",
      "layer": "Java source",
      "blocks": [
        {
          "start": 1,
          "end": 14,
          "name": "Expose per-survey imagery status",
          "domain": "REST APIs",
          "kind": "method",
          "comment": "Expose per-survey imagery status",
          "anchor": "Day 4 · 10:45",
          "status": "Illustrative training action",
          "lessonId": "ATSJ-D4-02"
        }
      ]
    },
    "mapping-ui/src/ImageryStatus.jsx": {
      "primary": "Web mapping",
      "layer": "React source",
      "blocks": [
        {
          "start": 1,
          "end": 15,
          "name": "Display processed and failed imagery in the map sidebar",
          "domain": "Web mapping",
          "kind": "method",
          "comment": "Display processed and failed imagery in the map sidebar",
          "anchor": "Day 4 · 13:30",
          "status": "Illustrative training action",
          "lessonId": "ATSJ-D4-03"
        }
      ]
    },
    "mapping-ui/scenarios/day04-map.json": {
      "primary": "Web mapping",
      "layer": "React source",
      "blocks": [
        {
          "start": 1,
          "end": 1,
          "name": "Inspect the map and failure state together",
          "domain": "Web mapping",
          "kind": "method",
          "comment": "Inspect the map and failure state together",
          "anchor": "Day 4 · 15:30",
          "status": "Illustrative training action",
          "lessonId": "ATSJ-D4-04"
        }
      ]
    },
    "performance/day05-access-pattern.json": {
      "primary": "Performance optimization",
      "layer": "Database access pattern",
      "blocks": [
        {
          "start": 1,
          "end": 1,
          "name": "Choose a status-specific secondary index",
          "domain": "Performance optimization",
          "kind": "method",
          "comment": "Choose a status-specific secondary index",
          "anchor": "Day 5 · 09:15",
          "status": "Illustrative training action",
          "lessonId": "ATSJ-D5-01"
        }
      ]
    },
    "services/survey-api/src/main/java/com/atsj/ImageryPageRepository.java": {
      "primary": "Performance optimization",
      "layer": "Refactored Java source",
      "blocks": [
        {
          "start": 1,
          "end": 16,
          "name": "Replace unbounded reads with a page-sized query",
          "domain": "Performance optimization",
          "kind": "method",
          "comment": "Replace unbounded reads with a page-sized query",
          "anchor": "Day 5 · 10:45",
          "status": "Illustrative training action",
          "lessonId": "ATSJ-D5-02"
        }
      ]
    },
    "performance/day05-benchmark-plan.json": {
      "primary": "Performance optimization",
      "layer": "Database access pattern",
      "blocks": [
        {
          "start": 1,
          "end": 1,
          "name": "Define a controlled scan-versus-query benchmark",
          "domain": "Performance optimization",
          "kind": "method",
          "comment": "Define a controlled scan-versus-query benchmark",
          "anchor": "Day 5 · 13:30",
          "status": "Illustrative training action",
          "lessonId": "ATSJ-D5-03"
        }
      ]
    },
    "deploy/day05-scale-plan.yaml": {
      "primary": "Microservices",
      "layer": "Orchestration plan",
      "blocks": [
        {
          "start": 1,
          "end": 19,
          "name": "Plan worker scaling using workload evidence",
          "domain": "Microservices",
          "kind": "method",
          "comment": "Plan worker scaling using workload evidence",
          "anchor": "Day 5 · 15:30",
          "status": "Illustrative training action",
          "lessonId": "ATSJ-D5-04"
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
    },
    {
      "name": "Day 01 · Survey API — validation and error handling",
      "ids": [
        "services/survey-api/src/main/java/com/atsj/SurveyLookup.java#L1-L8",
        "services/survey-api/src/main/java/com/atsj/SurveyDetailController.java#L1-L15",
        "services/survey-api/src/test/java/com/atsj/SurveyDetailControllerTest.java#L1-L9",
        "mapping-ui/src/SurveyStatus.jsx#L1-L16"
      ]
    },
    {
      "name": "Day 02 · Aerial imagery — event-driven metadata",
      "ids": [
        "cloud/day02-object.json#L1-L1",
        "cloud/worker/src/main/java/com/atsj/ImageKey.java#L1-L10",
        "cloud/worker/src/main/java/com/atsj/MetadataWriter.java#L1-L19",
        "cloud/day02-items.json#L1-L1"
      ]
    },
    {
      "name": "Day 03 · Processing microservices — image status workflow",
      "ids": [
        "services/imagery-worker/src/main/java/com/atsj/ProcessingStatus.java#L1-L12",
        "services/imagery-worker/src/main/java/com/atsj/ProcessingStore.java#L1-L18",
        "services/imagery-worker/Dockerfile#L1-L4",
        "deploy/imagery-worker.yaml#L1-L18"
      ]
    },
    {
      "name": "Day 04 · React mapping — show processing state and recover failures",
      "ids": [
        "cloud/day04-processing-state.json#L1-L1",
        "services/survey-api/src/main/java/com/atsj/ImageryController.java#L1-L14",
        "mapping-ui/src/ImageryStatus.jsx#L1-L15",
        "mapping-ui/scenarios/day04-map.json#L1-L1"
      ]
    },
    {
      "name": "Day 05 · Performance — bounded queries, indexing and refactoring",
      "ids": [
        "performance/day05-access-pattern.json#L1-L1",
        "services/survey-api/src/main/java/com/atsj/ImageryPageRepository.java#L1-L16",
        "performance/day05-benchmark-plan.json#L1-L1",
        "deploy/day05-scale-plan.yaml#L1-L19"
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
    },
    {
      "from": "services/survey-api/src/main/java/com/atsj/ImageryRepository.java#L1-L19",
      "to": "services/survey-api/src/main/java/com/atsj/SurveyLookup.java#L1-L8",
      "evidence": "Scenario progression: the prior engineering action informs this action.",
      "kind": "workflow",
      "confidence": "high"
    },
    {
      "from": "services/survey-api/src/main/java/com/atsj/SurveyLookup.java#L1-L8",
      "to": "services/survey-api/src/main/java/com/atsj/SurveyDetailController.java#L1-L15",
      "evidence": "Scenario progression: the prior engineering action informs this action.",
      "kind": "workflow",
      "confidence": "high"
    },
    {
      "from": "services/survey-api/src/main/java/com/atsj/SurveyDetailController.java#L1-L15",
      "to": "services/survey-api/src/test/java/com/atsj/SurveyDetailControllerTest.java#L1-L9",
      "evidence": "Scenario progression: the prior engineering action informs this action.",
      "kind": "workflow",
      "confidence": "high"
    },
    {
      "from": "services/survey-api/src/test/java/com/atsj/SurveyDetailControllerTest.java#L1-L9",
      "to": "mapping-ui/src/SurveyStatus.jsx#L1-L16",
      "evidence": "Scenario progression: the prior engineering action informs this action.",
      "kind": "workflow",
      "confidence": "high"
    },
    {
      "from": "mapping-ui/src/SurveyStatus.jsx#L1-L16",
      "to": "cloud/day02-object.json#L1-L1",
      "evidence": "Scenario progression: the prior engineering action informs this action.",
      "kind": "workflow",
      "confidence": "high"
    },
    {
      "from": "cloud/day02-object.json#L1-L1",
      "to": "cloud/worker/src/main/java/com/atsj/ImageKey.java#L1-L10",
      "evidence": "Scenario progression: the prior engineering action informs this action.",
      "kind": "workflow",
      "confidence": "high"
    },
    {
      "from": "cloud/worker/src/main/java/com/atsj/ImageKey.java#L1-L10",
      "to": "cloud/worker/src/main/java/com/atsj/MetadataWriter.java#L1-L19",
      "evidence": "Scenario progression: the prior engineering action informs this action.",
      "kind": "workflow",
      "confidence": "high"
    },
    {
      "from": "cloud/worker/src/main/java/com/atsj/MetadataWriter.java#L1-L19",
      "to": "cloud/day02-items.json#L1-L1",
      "evidence": "Scenario progression: the prior engineering action informs this action.",
      "kind": "workflow",
      "confidence": "high"
    },
    {
      "from": "cloud/day02-items.json#L1-L1",
      "to": "services/imagery-worker/src/main/java/com/atsj/ProcessingStatus.java#L1-L12",
      "evidence": "Scenario progression: the prior engineering action informs this action.",
      "kind": "workflow",
      "confidence": "high"
    },
    {
      "from": "services/imagery-worker/src/main/java/com/atsj/ProcessingStatus.java#L1-L12",
      "to": "services/imagery-worker/src/main/java/com/atsj/ProcessingStore.java#L1-L18",
      "evidence": "Scenario progression: the prior engineering action informs this action.",
      "kind": "workflow",
      "confidence": "high"
    },
    {
      "from": "services/imagery-worker/src/main/java/com/atsj/ProcessingStore.java#L1-L18",
      "to": "services/imagery-worker/Dockerfile#L1-L4",
      "evidence": "Scenario progression: the prior engineering action informs this action.",
      "kind": "workflow",
      "confidence": "high"
    },
    {
      "from": "services/imagery-worker/Dockerfile#L1-L4",
      "to": "deploy/imagery-worker.yaml#L1-L18",
      "evidence": "Scenario progression: the prior engineering action informs this action.",
      "kind": "workflow",
      "confidence": "high"
    },
    {
      "from": "deploy/imagery-worker.yaml#L1-L18",
      "to": "cloud/day04-processing-state.json#L1-L1",
      "evidence": "Scenario progression: the prior engineering action informs this action.",
      "kind": "workflow",
      "confidence": "high"
    },
    {
      "from": "cloud/day04-processing-state.json#L1-L1",
      "to": "services/survey-api/src/main/java/com/atsj/ImageryController.java#L1-L14",
      "evidence": "Scenario progression: the prior engineering action informs this action.",
      "kind": "workflow",
      "confidence": "high"
    },
    {
      "from": "services/survey-api/src/main/java/com/atsj/ImageryController.java#L1-L14",
      "to": "mapping-ui/src/ImageryStatus.jsx#L1-L15",
      "evidence": "Scenario progression: the prior engineering action informs this action.",
      "kind": "workflow",
      "confidence": "high"
    },
    {
      "from": "mapping-ui/src/ImageryStatus.jsx#L1-L15",
      "to": "mapping-ui/scenarios/day04-map.json#L1-L1",
      "evidence": "Scenario progression: the prior engineering action informs this action.",
      "kind": "workflow",
      "confidence": "high"
    },
    {
      "from": "mapping-ui/scenarios/day04-map.json#L1-L1",
      "to": "performance/day05-access-pattern.json#L1-L1",
      "evidence": "Scenario progression: the prior engineering action informs this action.",
      "kind": "workflow",
      "confidence": "high"
    },
    {
      "from": "performance/day05-access-pattern.json#L1-L1",
      "to": "services/survey-api/src/main/java/com/atsj/ImageryPageRepository.java#L1-L16",
      "evidence": "Scenario progression: the prior engineering action informs this action.",
      "kind": "workflow",
      "confidence": "high"
    },
    {
      "from": "services/survey-api/src/main/java/com/atsj/ImageryPageRepository.java#L1-L16",
      "to": "performance/day05-benchmark-plan.json#L1-L1",
      "evidence": "Scenario progression: the prior engineering action informs this action.",
      "kind": "workflow",
      "confidence": "high"
    },
    {
      "from": "performance/day05-benchmark-plan.json#L1-L1",
      "to": "deploy/day05-scale-plan.yaml#L1-L19",
      "evidence": "Scenario progression: the prior engineering action informs this action.",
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
    "services/survey-api/src/main/java/com/atsj/ImageryRepository.java#L1-L19",
    "file:services/survey-api/src/main/java/com/atsj/SurveyLookup.java",
    "services/survey-api/src/main/java/com/atsj/SurveyLookup.java#L1-L8",
    "file:services/survey-api/src/main/java/com/atsj/SurveyDetailController.java",
    "services/survey-api/src/main/java/com/atsj/SurveyDetailController.java#L1-L15",
    "file:services/survey-api/src/test/java/com/atsj/SurveyDetailControllerTest.java",
    "services/survey-api/src/test/java/com/atsj/SurveyDetailControllerTest.java#L1-L9",
    "file:mapping-ui/src/SurveyStatus.jsx",
    "mapping-ui/src/SurveyStatus.jsx#L1-L16",
    "file:cloud/day02-object.json",
    "cloud/day02-object.json#L1-L1",
    "file:cloud/worker/src/main/java/com/atsj/ImageKey.java",
    "cloud/worker/src/main/java/com/atsj/ImageKey.java#L1-L10",
    "file:cloud/worker/src/main/java/com/atsj/MetadataWriter.java",
    "cloud/worker/src/main/java/com/atsj/MetadataWriter.java#L1-L19",
    "file:cloud/day02-items.json",
    "cloud/day02-items.json#L1-L1",
    "file:services/imagery-worker/src/main/java/com/atsj/ProcessingStatus.java",
    "services/imagery-worker/src/main/java/com/atsj/ProcessingStatus.java#L1-L12",
    "file:services/imagery-worker/src/main/java/com/atsj/ProcessingStore.java",
    "services/imagery-worker/src/main/java/com/atsj/ProcessingStore.java#L1-L18",
    "file:services/imagery-worker/Dockerfile",
    "services/imagery-worker/Dockerfile#L1-L4",
    "file:deploy/imagery-worker.yaml",
    "deploy/imagery-worker.yaml#L1-L18",
    "file:cloud/day04-processing-state.json",
    "cloud/day04-processing-state.json#L1-L1",
    "file:services/survey-api/src/main/java/com/atsj/ImageryController.java",
    "services/survey-api/src/main/java/com/atsj/ImageryController.java#L1-L14",
    "file:mapping-ui/src/ImageryStatus.jsx",
    "mapping-ui/src/ImageryStatus.jsx#L1-L15",
    "file:mapping-ui/scenarios/day04-map.json",
    "mapping-ui/scenarios/day04-map.json#L1-L1",
    "file:performance/day05-access-pattern.json",
    "performance/day05-access-pattern.json#L1-L1",
    "file:services/survey-api/src/main/java/com/atsj/ImageryPageRepository.java",
    "services/survey-api/src/main/java/com/atsj/ImageryPageRepository.java#L1-L16",
    "file:performance/day05-benchmark-plan.json",
    "performance/day05-benchmark-plan.json#L1-L1",
    "file:deploy/day05-scale-plan.yaml",
    "deploy/day05-scale-plan.yaml#L1-L19"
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
    "services/survey-api/src/main/java/com/atsj/ImageryRepository.java#L1-L19",
    "file:services/survey-api/src/main/java/com/atsj/SurveyLookup.java",
    "services/survey-api/src/main/java/com/atsj/SurveyLookup.java#L1-L8",
    "file:services/survey-api/src/main/java/com/atsj/SurveyDetailController.java",
    "services/survey-api/src/main/java/com/atsj/SurveyDetailController.java#L1-L15",
    "file:services/survey-api/src/test/java/com/atsj/SurveyDetailControllerTest.java",
    "services/survey-api/src/test/java/com/atsj/SurveyDetailControllerTest.java#L1-L9",
    "file:mapping-ui/src/SurveyStatus.jsx",
    "mapping-ui/src/SurveyStatus.jsx#L1-L16",
    "file:cloud/day02-object.json",
    "cloud/day02-object.json#L1-L1",
    "file:cloud/worker/src/main/java/com/atsj/ImageKey.java",
    "cloud/worker/src/main/java/com/atsj/ImageKey.java#L1-L10",
    "file:cloud/worker/src/main/java/com/atsj/MetadataWriter.java",
    "cloud/worker/src/main/java/com/atsj/MetadataWriter.java#L1-L19",
    "file:cloud/day02-items.json",
    "cloud/day02-items.json#L1-L1",
    "file:services/imagery-worker/src/main/java/com/atsj/ProcessingStatus.java",
    "services/imagery-worker/src/main/java/com/atsj/ProcessingStatus.java#L1-L12",
    "file:services/imagery-worker/src/main/java/com/atsj/ProcessingStore.java",
    "services/imagery-worker/src/main/java/com/atsj/ProcessingStore.java#L1-L18",
    "file:services/imagery-worker/Dockerfile",
    "services/imagery-worker/Dockerfile#L1-L4",
    "file:deploy/imagery-worker.yaml",
    "deploy/imagery-worker.yaml#L1-L18",
    "file:cloud/day04-processing-state.json",
    "cloud/day04-processing-state.json#L1-L1",
    "file:services/survey-api/src/main/java/com/atsj/ImageryController.java",
    "services/survey-api/src/main/java/com/atsj/ImageryController.java#L1-L14",
    "file:mapping-ui/src/ImageryStatus.jsx",
    "mapping-ui/src/ImageryStatus.jsx#L1-L15",
    "file:mapping-ui/scenarios/day04-map.json",
    "mapping-ui/scenarios/day04-map.json#L1-L1",
    "file:performance/day05-access-pattern.json",
    "performance/day05-access-pattern.json#L1-L1",
    "file:services/survey-api/src/main/java/com/atsj/ImageryPageRepository.java",
    "services/survey-api/src/main/java/com/atsj/ImageryPageRepository.java#L1-L16",
    "file:performance/day05-benchmark-plan.json",
    "performance/day05-benchmark-plan.json#L1-L1",
    "file:deploy/day05-scale-plan.yaml",
    "deploy/day05-scale-plan.yaml#L1-L19"
  ],
  "legacyReplayEvents": {},
  "legacyIdMap": {},
  "replayVersion": 4,
  "audit": {
    "files": 29,
    "blocks": 29,
    "steps": 58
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
    },
    {
      "title": "Day 1 · IntelliJ IDEA — Validate the requested survey ID",
      "startStep": 20,
      "id": "services/survey-api/src/main/java/com/atsj/SurveyLookup.java#L1-L8"
    },
    {
      "title": "Day 1 · IntelliJ IDEA — Return 400 or 404 for invalid or missing surveys",
      "startStep": 22,
      "id": "services/survey-api/src/main/java/com/atsj/SurveyDetailController.java#L1-L15"
    },
    {
      "title": "Day 1 · IntelliJ IDEA — Add regression tests for API responses",
      "startStep": 24,
      "id": "services/survey-api/src/test/java/com/atsj/SurveyDetailControllerTest.java#L1-L9"
    },
    {
      "title": "Day 1 · React — Connect map selection to survey details",
      "startStep": 26,
      "id": "mapping-ui/src/SurveyStatus.jsx#L1-L16"
    },
    {
      "title": "Day 2 · AWS S3 — Inspect a newly uploaded survey image",
      "startStep": 28,
      "id": "cloud/day02-object.json#L1-L1"
    },
    {
      "title": "Day 2 · AWS Lambda — Reject malformed imagery event keys",
      "startStep": 30,
      "id": "cloud/worker/src/main/java/com/atsj/ImageKey.java#L1-L10"
    },
    {
      "title": "Day 2 · AWS Lambda — Prevent duplicate upload registration",
      "startStep": 32,
      "id": "cloud/worker/src/main/java/com/atsj/MetadataWriter.java#L1-L19"
    },
    {
      "title": "Day 2 · AWS DynamoDB — Verify the resulting metadata item",
      "startStep": 34,
      "id": "cloud/day02-items.json#L1-L1"
    },
    {
      "title": "Day 3 · IntelliJ IDEA — Define imagery state transitions",
      "startStep": 36,
      "id": "services/imagery-worker/src/main/java/com/atsj/ProcessingStatus.java#L1-L12"
    },
    {
      "title": "Day 3 · IntelliJ IDEA — Claim one image with a conditional update",
      "startStep": 38,
      "id": "services/imagery-worker/src/main/java/com/atsj/ProcessingStore.java#L1-L18"
    },
    {
      "title": "Day 3 · Docker Desktop — Package the worker separately from the API",
      "startStep": 40,
      "id": "services/imagery-worker/Dockerfile#L1-L4"
    },
    {
      "title": "Day 3 · Kubernetes — Define independent worker replicas",
      "startStep": 42,
      "id": "deploy/imagery-worker.yaml#L1-L18"
    },
    {
      "title": "Day 4 · AWS DynamoDB — Inspect the simulated worker outcomes",
      "startStep": 44,
      "id": "cloud/day04-processing-state.json#L1-L1"
    },
    {
      "title": "Day 4 · IntelliJ IDEA — Expose per-survey imagery status",
      "startStep": 46,
      "id": "services/survey-api/src/main/java/com/atsj/ImageryController.java#L1-L14"
    },
    {
      "title": "Day 4 · React — Display processed and failed imagery in the map sidebar",
      "startStep": 48,
      "id": "mapping-ui/src/ImageryStatus.jsx#L1-L15"
    },
    {
      "title": "Day 4 · React — Inspect the map and failure state together",
      "startStep": 50,
      "id": "mapping-ui/scenarios/day04-map.json#L1-L1"
    },
    {
      "title": "Day 5 · Database indexing — Choose a status-specific secondary index",
      "startStep": 52,
      "id": "performance/day05-access-pattern.json#L1-L1"
    },
    {
      "title": "Day 5 · Code refactoring — Replace unbounded reads with a page-sized query",
      "startStep": 54,
      "id": "services/survey-api/src/main/java/com/atsj/ImageryPageRepository.java#L1-L16"
    },
    {
      "title": "Day 5 · Database indexing — Define a controlled scan-versus-query benchmark",
      "startStep": 56,
      "id": "performance/day05-benchmark-plan.json#L1-L1"
    },
    {
      "title": "Day 5 · Kubernetes — Plan worker scaling using workload evidence",
      "startStep": 58,
      "id": "deploy/day05-scale-plan.yaml#L1-L19"
    }
  ]
};
