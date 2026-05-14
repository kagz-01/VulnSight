# VulnSight: AI-Powered Vulnerability Scanner

## What is VulnSight?
VulnSight is a next-generation, AI-native security scanning platform. It goes beyond traditional static application security testing (SAST) rule-based pattern matching by leveraging Abstract Syntax Trees (AST) and machine learning to understand code context, data flow, and complex vulnerability patterns. The platform focuses heavily on detecting exploitable paths before code reaches production environments.

## Why Does It Exist?
With the explosion of complex, AI-generated code and massive codebases, manual code review and traditional regex-based scanners are no longer sufficient. They generate too many false positives and miss subtle, contextual flaws. VulnSight was built to:
1. **Reduce Alert Fatigue**: Provide high-confidence vulnerability reports with clear, context-aware details.
2. **Understand Code Semantics**: Analyze the structure of code rather than just its text.
3. **Automate Security at Scale**: Integrate directly into developer workflows and CI/CD pipelines to enforce "shift-left" security.

## How Does It Work?
1. **Ingestion**: Code is uploaded via the Deno Fresh dashboard.
2. **AST Extraction**: The Python engine uses `tree-sitter` to parse the source code (currently supporting **Java** and **Go**) into an Abstract Syntax Tree.
3. **Pattern Analysis & ML Inference**: The engine traverses the AST to identify vulnerable patterns (e.g., SQL injections in Java, insecure HTTP server configurations in Go). The architecture is primed to support advanced Graph Neural Networks and XGBoost classifiers for deeper contextual analysis.
4. **Reporting**: Findings are formatted into a SARIF-compatible structure and displayed on the high-contrast dashboard, pinpointing the exact line and context of the vulnerability.

## Technology Stack
- **Dashboard / API Gateway**: 
  - **Deno Fresh**: Edge-native, highly performant web framework.
  - **Tailwind CSS**: Utility-first styling for a premium, high-contrast, "cyber-auditor" aesthetic.
  - **Preact Signals**: Efficient state management for real-time scanning feedback.
- **Scanning Engine**:
  - **Python 3.11 & FastAPI**: High-speed, async REST API capable of handling concurrent scan requests.
  - **Tree-sitter**: Ultra-fast incremental parsing system for robust AST generation.
  - **PyTorch & XGBoost**: (Architected for) Machine learning inference on extracted code features.
- **Infrastructure & Orchestration**:
  - **Docker**: Containerized services for consistency across environments.
  - **Kubernetes (K8s)**: Scalable orchestration with defined Deployments and Services for both the Engine and Dashboard.

## Getting Started

### Local Development
1. **Engine**:
    ```bash
    cd engine
    python3 -m venv venv
    source venv/bin/activate
    pip install -r requirements.txt
    uvicorn main:app --reload
    ```
2. **Dashboard**:
    ```bash
    cd dashboard
    deno task start
    ```

### Kubernetes Deployment
1. Build your Docker images:
   ```bash
   docker build -t vulnsight-engine:latest ./engine
   docker build -t vulnsight-dashboard:latest ./dashboard
   ```
2. Apply the Kubernetes manifests:
   ```bash
   kubectl apply -f k8s/
   ```

## Development Status
- [x] Deno Fresh Dashboard Setup
- [x] FastAPI Scanning Engine Setup
- [x] Java AST Parsing & Vulnerability Rules
- [x] Go AST Parsing & Vulnerability Rules
- [x] Dockerization & Kubernetes Manifests
- [ ] Integration of Advanced GNN/XGBoost Models
