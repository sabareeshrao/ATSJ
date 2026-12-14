window.DEEPRESEARCH_DATA={
  "revision": "atsj-demo-001",
  "palette": {
    "Slack": "#b798e9",
    "Jira": "#779fea",
    "Confluence": "#9ab8ff",
    "DBeaver": "#a5c7ad",
    "IntelliJ IDEA": "#79bf9c",
    "Terminal": "#a3d6af",
    "Postman": "#f0a373",
    "VS Code": "#64a9df",
    "Chrome DevTools": "#d9c77b",
    "GeoPlatform": "#69c9b9",
    "GitHub": "#b7c1cd",
    "GitHub Actions": "#8fbbd8",
    "Docker Desktop": "#71b7e8",
    "AWS Console": "#e6b26c",
    "Kubernetes": "#a3a8f1",
    "Grafana": "#e5a879"
  },
  "descriptions": {
    "Slack": "Morning stand-up",
    "Jira": "Review acceptance criteria",
    "Confluence": "Read the API contract",
    "DBeaver": "Create and seed the project table",
    "IntelliJ IDEA": "Implement the Java endpoint",
    "Terminal": "Start the backend locally",
    "Postman": "Test success and missing project",
    "VS Code": "Render the project in React",
    "Chrome DevTools": "Inspect the frontend network request",
    "GeoPlatform": "Verify the product feature",
    "GitHub": "Review and commit the change",
    "GitHub Actions": "Inspect a build pipeline",
    "Docker Desktop": "Package the backend image",
    "AWS Console": "Plan object storage and metadata",
    "Kubernetes": "Inspect deployment configuration",
    "Grafana": "Inspect production-style metrics"
  },
  "layerPalette": {
    "Team conversation": "#b798e9",
    "Work item": "#779fea",
    "API contract": "#9ab8ff",
    "Database migration": "#a5c7ad",
    "Java source": "#79bf9c",
    "Shell command": "#a3d6af",
    "HTTP request": "#f0a373",
    "React source": "#64a9df",
    "Browser trace": "#d9c77b",
    "Product view": "#69c9b9",
    "Code review": "#b7c1cd",
    "CI workflow": "#8fbbd8",
    "Container configuration": "#71b7e8",
    "Cloud resource plan": "#e6b26c",
    "Orchestration plan": "#a3a8f1",
    "Monitoring sample": "#e5a879"
  },
  "layerDescriptions": {
    "Team conversation": "Engineering / #survey-platform",
    "Work item": "ATSJ-101 · Survey project details",
    "API contract": "Engineering wiki / Survey API",
    "Database migration": "PostgreSQL / ats_demo / SQL Editor",
    "Java source": "IntelliJ / ProjectController.java",
    "Shell command": "Terminal / backend",
    "HTTP request": "My Workspace / Survey API",
    "React source": "VS Code / ProjectCard.jsx",
    "Browser trace": "Chrome DevTools / Network",
    "Product view": "ATSJ GeoPlatform / Project overview",
    "Code review": "GitHub / Pull requests / #101",
    "CI workflow": "Actions / Example CI",
    "Container configuration": "Docker Desktop / Images",
    "Cloud resource plan": "AWS / S3 + Lambda + DynamoDB",
    "Orchestration plan": "Kubernetes / Workloads",
    "Monitoring sample": "Grafana / API health"
  },
  "manifest": {
    "communication/standup.md": {
      "primary": "Slack",
      "layer": "Team conversation",
      "blocks": [
        {
          "start": 1,
          "end": 3,
          "name": "Morning stand-up",
          "domain": "Slack",
          "kind": "declaration",
          "comment": "Morning stand-up",
          "anchor": "Demo · 09:00",
          "status": "Illustrative training action",
          "lessonId": "ATSJ-001"
        }
      ]
    },
    "tickets/ATSJ-101.md": {
      "primary": "Jira",
      "layer": "Work item",
      "blocks": [
        {
          "start": 1,
          "end": 5,
          "name": "Review acceptance criteria",
          "domain": "Jira",
          "kind": "declaration",
          "comment": "Review acceptance criteria",
          "anchor": "Demo · 09:15",
          "status": "Illustrative training action",
          "lessonId": "ATSJ-002"
        }
      ]
    },
    "docs/project-api.md": {
      "primary": "Confluence",
      "layer": "API contract",
      "blocks": [
        {
          "start": 1,
          "end": 4,
          "name": "Read the API contract",
          "domain": "Confluence",
          "kind": "declaration",
          "comment": "Read the API contract",
          "anchor": "Demo · 09:30",
          "status": "Illustrative training action",
          "lessonId": "ATSJ-003"
        }
      ]
    },
    "database/V001__projects.sql": {
      "primary": "DBeaver",
      "layer": "Database migration",
      "blocks": [
        {
          "start": 1,
          "end": 3,
          "name": "Create and seed the project table",
          "domain": "DBeaver",
          "kind": "sql",
          "comment": "Create and seed the project table",
          "anchor": "Demo · 09:45",
          "status": "Illustrative training action",
          "lessonId": "ATSJ-004"
        }
      ]
    },
    "application/backend/src/main/java/com/atsj/ProjectController.java": {
      "primary": "IntelliJ IDEA",
      "layer": "Java source",
      "blocks": [
        {
          "start": 1,
          "end": 16,
          "name": "Implement the Java endpoint",
          "domain": "IntelliJ IDEA",
          "kind": "method",
          "comment": "Implement the Java endpoint",
          "anchor": "Demo · 10:00",
          "status": "Illustrative training action",
          "lessonId": "ATSJ-005"
        }
      ]
    },
    "execution/run-local.sh": {
      "primary": "Terminal",
      "layer": "Shell command",
      "blocks": [
        {
          "start": 1,
          "end": 2,
          "name": "Start the backend locally",
          "domain": "Terminal",
          "kind": "declaration",
          "comment": "Start the backend locally",
          "anchor": "Demo · 10:15",
          "status": "Illustrative training action",
          "lessonId": "ATSJ-006"
        }
      ]
    },
    "verification/project-api.http": {
      "primary": "Postman",
      "layer": "HTTP request",
      "blocks": [
        {
          "start": 1,
          "end": 4,
          "name": "Test success and missing project",
          "domain": "Postman",
          "kind": "declaration",
          "comment": "Test success and missing project",
          "anchor": "Demo · 10:30",
          "status": "Illustrative training action",
          "lessonId": "ATSJ-007"
        }
      ]
    },
    "application/frontend/src/ProjectCard.jsx": {
      "primary": "VS Code",
      "layer": "React source",
      "blocks": [
        {
          "start": 1,
          "end": 10,
          "name": "Render the project in React",
          "domain": "VS Code",
          "kind": "method",
          "comment": "Render the project in React",
          "anchor": "Demo · 10:45",
          "status": "Illustrative training action",
          "lessonId": "ATSJ-008"
        }
      ]
    },
    "verification/browser-network.txt": {
      "primary": "Chrome DevTools",
      "layer": "Browser trace",
      "blocks": [
        {
          "start": 1,
          "end": 5,
          "name": "Inspect the frontend network request",
          "domain": "Chrome DevTools",
          "kind": "declaration",
          "comment": "Inspect the frontend network request",
          "anchor": "Demo · 11:00",
          "status": "Illustrative training action",
          "lessonId": "ATSJ-009"
        }
      ]
    },
    "product/survey-card.json": {
      "primary": "GeoPlatform",
      "layer": "Product view",
      "blocks": [
        {
          "start": 1,
          "end": 1,
          "name": "Verify the product feature",
          "domain": "GeoPlatform",
          "kind": "declaration",
          "comment": "Verify the product feature",
          "anchor": "Demo · 11:15",
          "status": "Illustrative training action",
          "lessonId": "ATSJ-010"
        }
      ]
    },
    "reviews/PR-101.md": {
      "primary": "GitHub",
      "layer": "Code review",
      "blocks": [
        {
          "start": 1,
          "end": 4,
          "name": "Review and commit the change",
          "domain": "GitHub",
          "kind": "declaration",
          "comment": "Review and commit the change",
          "anchor": "Demo · 11:30",
          "status": "Illustrative training action",
          "lessonId": "ATSJ-011"
        }
      ]
    },
    ".github/workflows/example-ci.yml": {
      "primary": "GitHub Actions",
      "layer": "CI workflow",
      "blocks": [
        {
          "start": 1,
          "end": 12,
          "name": "Inspect a build pipeline",
          "domain": "GitHub Actions",
          "kind": "declaration",
          "comment": "Inspect a build pipeline",
          "anchor": "Demo · 11:45",
          "status": "Illustrative training action",
          "lessonId": "ATSJ-012"
        }
      ]
    },
    "deployment/Dockerfile": {
      "primary": "Docker Desktop",
      "layer": "Container configuration",
      "blocks": [
        {
          "start": 1,
          "end": 5,
          "name": "Package the backend image",
          "domain": "Docker Desktop",
          "kind": "declaration",
          "comment": "Package the backend image",
          "anchor": "Demo · 12:00",
          "status": "Illustrative training action",
          "lessonId": "ATSJ-013"
        }
      ]
    },
    "cloud/resources.json": {
      "primary": "AWS Console",
      "layer": "Cloud resource plan",
      "blocks": [
        {
          "start": 1,
          "end": 1,
          "name": "Plan object storage and metadata",
          "domain": "AWS Console",
          "kind": "declaration",
          "comment": "Plan object storage and metadata",
          "anchor": "Demo · 12:15",
          "status": "Illustrative training action",
          "lessonId": "ATSJ-014"
        }
      ]
    },
    "deployment/k8s.yaml": {
      "primary": "Kubernetes",
      "layer": "Orchestration plan",
      "blocks": [
        {
          "start": 1,
          "end": 17,
          "name": "Inspect deployment configuration",
          "domain": "Kubernetes",
          "kind": "declaration",
          "comment": "Inspect deployment configuration",
          "anchor": "Demo · 12:30",
          "status": "Illustrative training action",
          "lessonId": "ATSJ-015"
        }
      ]
    },
    "observability/metrics.json": {
      "primary": "Grafana",
      "layer": "Monitoring sample",
      "blocks": [
        {
          "start": 1,
          "end": 1,
          "name": "Inspect production-style metrics",
          "domain": "Grafana",
          "kind": "declaration",
          "comment": "Inspect production-style metrics",
          "anchor": "Demo · 12:45",
          "status": "Illustrative training action",
          "lessonId": "ATSJ-016"
        }
      ]
    }
  },
  "sections": [
    [
      "01 · Requirements & planning",
      [
        "Slack",
        "Jira",
        "Confluence"
      ]
    ],
    [
      "02 · Backend implementation",
      [
        "DBeaver",
        "IntelliJ IDEA",
        "Terminal"
      ]
    ],
    [
      "03 · API & frontend verification",
      [
        "Postman",
        "VS Code",
        "Chrome DevTools",
        "GeoPlatform"
      ]
    ],
    [
      "04 · Review, cloud & operations",
      [
        "GitHub",
        "GitHub Actions",
        "Docker Desktop",
        "AWS Console",
        "Kubernetes",
        "Grafana"
      ]
    ]
  ],
  "phases": [
    {
      "name": "01 · Requirements & planning",
      "ids": [
        "communication/standup.md#L1-L3",
        "tickets/ATSJ-101.md#L1-L5",
        "docs/project-api.md#L1-L4"
      ]
    },
    {
      "name": "02 · Backend implementation",
      "ids": [
        "database/V001__projects.sql#L1-L3",
        "application/backend/src/main/java/com/atsj/ProjectController.java#L1-L16",
        "execution/run-local.sh#L1-L2"
      ]
    },
    {
      "name": "03 · API & frontend verification",
      "ids": [
        "verification/project-api.http#L1-L4",
        "application/frontend/src/ProjectCard.jsx#L1-L10",
        "verification/browser-network.txt#L1-L5",
        "product/survey-card.json#L1-L1"
      ]
    },
    {
      "name": "04 · Review, cloud & operations",
      "ids": [
        "reviews/PR-101.md#L1-L4",
        ".github/workflows/example-ci.yml#L1-L12",
        "deployment/Dockerfile#L1-L5",
        "cloud/resources.json#L1-L1",
        "deployment/k8s.yaml#L1-L17",
        "observability/metrics.json#L1-L1"
      ]
    }
  ],
  "edges": [
    {
      "from": "communication/standup.md#L1-L3",
      "to": "tickets/ATSJ-101.md#L1-L5",
      "evidence": "Training workflow: previous artifact informs the next engineering action.",
      "kind": "workflow",
      "confidence": "high"
    },
    {
      "from": "tickets/ATSJ-101.md#L1-L5",
      "to": "docs/project-api.md#L1-L4",
      "evidence": "Training workflow: previous artifact informs the next engineering action.",
      "kind": "workflow",
      "confidence": "high"
    },
    {
      "from": "docs/project-api.md#L1-L4",
      "to": "database/V001__projects.sql#L1-L3",
      "evidence": "Training workflow: previous artifact informs the next engineering action.",
      "kind": "workflow",
      "confidence": "high"
    },
    {
      "from": "database/V001__projects.sql#L1-L3",
      "to": "application/backend/src/main/java/com/atsj/ProjectController.java#L1-L16",
      "evidence": "Training workflow: previous artifact informs the next engineering action.",
      "kind": "workflow",
      "confidence": "high"
    },
    {
      "from": "application/backend/src/main/java/com/atsj/ProjectController.java#L1-L16",
      "to": "execution/run-local.sh#L1-L2",
      "evidence": "Training workflow: previous artifact informs the next engineering action.",
      "kind": "workflow",
      "confidence": "high"
    },
    {
      "from": "execution/run-local.sh#L1-L2",
      "to": "verification/project-api.http#L1-L4",
      "evidence": "Training workflow: previous artifact informs the next engineering action.",
      "kind": "workflow",
      "confidence": "high"
    },
    {
      "from": "verification/project-api.http#L1-L4",
      "to": "application/frontend/src/ProjectCard.jsx#L1-L10",
      "evidence": "Training workflow: previous artifact informs the next engineering action.",
      "kind": "workflow",
      "confidence": "high"
    },
    {
      "from": "application/frontend/src/ProjectCard.jsx#L1-L10",
      "to": "verification/browser-network.txt#L1-L5",
      "evidence": "Training workflow: previous artifact informs the next engineering action.",
      "kind": "workflow",
      "confidence": "high"
    },
    {
      "from": "verification/browser-network.txt#L1-L5",
      "to": "product/survey-card.json#L1-L1",
      "evidence": "Training workflow: previous artifact informs the next engineering action.",
      "kind": "workflow",
      "confidence": "high"
    },
    {
      "from": "product/survey-card.json#L1-L1",
      "to": "reviews/PR-101.md#L1-L4",
      "evidence": "Training workflow: previous artifact informs the next engineering action.",
      "kind": "workflow",
      "confidence": "high"
    },
    {
      "from": "reviews/PR-101.md#L1-L4",
      "to": ".github/workflows/example-ci.yml#L1-L12",
      "evidence": "Training workflow: previous artifact informs the next engineering action.",
      "kind": "workflow",
      "confidence": "high"
    },
    {
      "from": ".github/workflows/example-ci.yml#L1-L12",
      "to": "deployment/Dockerfile#L1-L5",
      "evidence": "Training workflow: previous artifact informs the next engineering action.",
      "kind": "workflow",
      "confidence": "high"
    },
    {
      "from": "deployment/Dockerfile#L1-L5",
      "to": "cloud/resources.json#L1-L1",
      "evidence": "Training workflow: previous artifact informs the next engineering action.",
      "kind": "workflow",
      "confidence": "high"
    },
    {
      "from": "cloud/resources.json#L1-L1",
      "to": "deployment/k8s.yaml#L1-L17",
      "evidence": "Training workflow: previous artifact informs the next engineering action.",
      "kind": "workflow",
      "confidence": "high"
    },
    {
      "from": "deployment/k8s.yaml#L1-L17",
      "to": "observability/metrics.json#L1-L1",
      "evidence": "Training workflow: previous artifact informs the next engineering action.",
      "kind": "workflow",
      "confidence": "high"
    }
  ],
  "events": [
    "file:communication/standup.md",
    "communication/standup.md#L1-L3",
    "file:tickets/ATSJ-101.md",
    "tickets/ATSJ-101.md#L1-L5",
    "file:docs/project-api.md",
    "docs/project-api.md#L1-L4",
    "file:database/V001__projects.sql",
    "database/V001__projects.sql#L1-L3",
    "file:application/backend/src/main/java/com/atsj/ProjectController.java",
    "application/backend/src/main/java/com/atsj/ProjectController.java#L1-L16",
    "file:execution/run-local.sh",
    "execution/run-local.sh#L1-L2",
    "file:verification/project-api.http",
    "verification/project-api.http#L1-L4",
    "file:application/frontend/src/ProjectCard.jsx",
    "application/frontend/src/ProjectCard.jsx#L1-L10",
    "file:verification/browser-network.txt",
    "verification/browser-network.txt#L1-L5",
    "file:product/survey-card.json",
    "product/survey-card.json#L1-L1",
    "file:reviews/PR-101.md",
    "reviews/PR-101.md#L1-L4",
    "file:.github/workflows/example-ci.yml",
    ".github/workflows/example-ci.yml#L1-L12",
    "file:deployment/Dockerfile",
    "deployment/Dockerfile#L1-L5",
    "file:cloud/resources.json",
    "cloud/resources.json#L1-L1",
    "file:deployment/k8s.yaml",
    "deployment/k8s.yaml#L1-L17",
    "file:observability/metrics.json",
    "observability/metrics.json#L1-L1"
  ],
  "previousReplayEvents": [
    "file:communication/standup.md",
    "communication/standup.md#L1-L3",
    "file:tickets/ATSJ-101.md",
    "tickets/ATSJ-101.md#L1-L5",
    "file:docs/project-api.md",
    "docs/project-api.md#L1-L4",
    "file:database/V001__projects.sql",
    "database/V001__projects.sql#L1-L3",
    "file:application/backend/src/main/java/com/atsj/ProjectController.java",
    "application/backend/src/main/java/com/atsj/ProjectController.java#L1-L16",
    "file:execution/run-local.sh",
    "execution/run-local.sh#L1-L2",
    "file:verification/project-api.http",
    "verification/project-api.http#L1-L4",
    "file:application/frontend/src/ProjectCard.jsx",
    "application/frontend/src/ProjectCard.jsx#L1-L10",
    "file:verification/browser-network.txt",
    "verification/browser-network.txt#L1-L5",
    "file:product/survey-card.json",
    "product/survey-card.json#L1-L1",
    "file:reviews/PR-101.md",
    "reviews/PR-101.md#L1-L4",
    "file:.github/workflows/example-ci.yml",
    ".github/workflows/example-ci.yml#L1-L12",
    "file:deployment/Dockerfile",
    "deployment/Dockerfile#L1-L5",
    "file:cloud/resources.json",
    "cloud/resources.json#L1-L1",
    "file:deployment/k8s.yaml",
    "deployment/k8s.yaml#L1-L17",
    "file:observability/metrics.json",
    "observability/metrics.json#L1-L1"
  ],
  "legacyReplayEvents": {},
  "legacyIdMap": {},
  "replayVersion": 4,
  "audit": {
    "files": 16,
    "blocks": 16,
    "steps": 32
  },
  "topics": [
    {
      "title": "Slack — Morning stand-up",
      "startStep": 2,
      "id": "communication/standup.md#L1-L3"
    },
    {
      "title": "Jira — Review acceptance criteria",
      "startStep": 4,
      "id": "tickets/ATSJ-101.md#L1-L5"
    },
    {
      "title": "Confluence — Read the API contract",
      "startStep": 6,
      "id": "docs/project-api.md#L1-L4"
    },
    {
      "title": "DBeaver — Create and seed the project table",
      "startStep": 8,
      "id": "database/V001__projects.sql#L1-L3"
    },
    {
      "title": "IntelliJ IDEA — Implement the Java endpoint",
      "startStep": 10,
      "id": "application/backend/src/main/java/com/atsj/ProjectController.java#L1-L16"
    },
    {
      "title": "Terminal — Start the backend locally",
      "startStep": 12,
      "id": "execution/run-local.sh#L1-L2"
    },
    {
      "title": "Postman — Test success and missing project",
      "startStep": 14,
      "id": "verification/project-api.http#L1-L4"
    },
    {
      "title": "VS Code — Render the project in React",
      "startStep": 16,
      "id": "application/frontend/src/ProjectCard.jsx#L1-L10"
    },
    {
      "title": "Chrome DevTools — Inspect the frontend network request",
      "startStep": 18,
      "id": "verification/browser-network.txt#L1-L5"
    },
    {
      "title": "GeoPlatform — Verify the product feature",
      "startStep": 20,
      "id": "product/survey-card.json#L1-L1"
    },
    {
      "title": "GitHub — Review and commit the change",
      "startStep": 22,
      "id": "reviews/PR-101.md#L1-L4"
    },
    {
      "title": "GitHub Actions — Inspect a build pipeline",
      "startStep": 24,
      "id": ".github/workflows/example-ci.yml#L1-L12"
    },
    {
      "title": "Docker Desktop — Package the backend image",
      "startStep": 26,
      "id": "deployment/Dockerfile#L1-L5"
    },
    {
      "title": "AWS Console — Plan object storage and metadata",
      "startStep": 28,
      "id": "cloud/resources.json#L1-L1"
    },
    {
      "title": "Kubernetes — Inspect deployment configuration",
      "startStep": 30,
      "id": "deployment/k8s.yaml#L1-L17"
    },
    {
      "title": "Grafana — Inspect production-style metrics",
      "startStep": 32,
      "id": "observability/metrics.json#L1-L1"
    }
  ]
};
