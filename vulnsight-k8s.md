# Project Plan: VulnSight

## Overview
VulnSight is an AI-powered vulnerability scanner for Java and Go.

## Project Type
**WEB + BACKEND**

## Success Criteria
- [ ] Scan engine identifies Java/Go vulnerabilities.
- [ ] Deno Fresh dashboard displays results.
- [ ] Orchestrated via Kubernetes.

## Tech Stack
- **Dashboard**: Deno Fresh + Tailwind CSS
- **AI Engine**: Python 3.11 + FastAPI + tree-sitter
- **Orchestration**: Kubernetes
- **Database**: PostgreSQL (Findings)

## File Structure
```
/
├── dashboard/        # Deno Fresh Dashboard
├── engine/           # Python AI Engine
├── k8s/              # Kubernetes Manifests
└── .agent/           # Agent config
```

## Task Breakdown

### Phase 1: Foundation (P0)
- `task_01`: Initialize Deno Fresh dashboard.
  - Agent: `frontend-specialist`
  - Skill: `app-builder`
  - Input: None
  - Output: `dashboard/` boilerplate
  - Verify: `deno task start` runs locally.
- `task_02`: Set up Python FastAPI engine.
  - Agent: `backend-specialist`
  - Skill: `python-patterns`
  - Input: None
  - Output: `engine/main.py`
  - Verify: `uvicorn main:app` runs.

### Phase 2: Core Scanning Logic (P1)
- `task_03`: Implement Java/Go parsers.
  - Agent: `security-auditor`
  - Skill: `vulnerability-scanner`
- `task_04`: Implement ML inference skeleton.
  - Agent: `backend-specialist`

### Phase 3: UI & Integration (P2)
- `task_05`: Build Dashboard UI with Tailwind.
  - Agent: `frontend-specialist`
- `task_06`: Connect Dashboard to Engine API.
  - Agent: `frontend-specialist`

### Phase 4: Kubernetes (P3)
- `task_07`: Create K8s manifests.
  - Agent: `devops-engineer`

## Phase X: Verification
- [ ] `python .agent/scripts/checklist.py .`
- [ ] `deno test`
- [ ] `pytest`
