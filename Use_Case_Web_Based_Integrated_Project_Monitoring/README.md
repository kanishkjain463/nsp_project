# Use Case: Web-Based Integrated Project-Monitoring Platform

Starter monorepo for a college project using React + Vite, Tailwind CSS, Recharts, Leaflet, Java Spring Boot, Python FastAPI, PostgreSQL, XGBoost and SHAP.

## Architecture
- `frontend/`: React dashboard, risk cards, Recharts chart, Leaflet project map.
- `ai-service/`: FastAPI feature engineering and baseline risk scoring. Includes optional XGBoost/SHAP integration points.
- `backend/`: Spring Boot REST API scaffold with project endpoints and role-based security outline.
- `database/schema.sql`: PostgreSQL tables and sample project data.

> Important: The included baseline risk score is a demonstration heuristic, not a validated prediction model. Train and evaluate an XGBoost model on representative historical project data before presenting predictions as real-world forecasts. The included login/security scaffold must be configured and tested before deployment.

## Requirements
- Node.js 20+
- Python 3.10+
- Java 17+
- PostgreSQL 15+

## 1. Start PostgreSQL
Create a database named `project_monitoring`, then run:
```bash
psql -U postgres -d project_monitoring -f database/schema.sql
```

## 2. Start AI service
```bash
cd ai-service
python -m venv .venv
# Windows:
.venv\Scripts\activate
# macOS/Linux:
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app:app --reload --port 8000
```
API docs: http://localhost:8000/docs

## 3. Start frontend
```bash
cd frontend
npm install
npm run dev
```
Open the URL printed by Vite. The dashboard calls the AI service at `http://localhost:8000`.

## 4. Start Spring Boot API (scaffold)
Configure PostgreSQL credentials in `backend/src/main/resources/application.properties`, then:
```bash
cd backend
mvn spring-boot:run
```
The Spring API scaffold runs on port 8080. It exposes a simple project endpoint. Connect the frontend through Spring Boot in a later integration step, and place the AI service behind authenticated server-side calls.

## Suggested roles
- `ADMIN`: manage users, projects and system configuration.
- `PROJECT_MANAGER`: create/update assigned projects and monitoring entries.
- `VIEWER`: read dashboards and project reports.

## Production checklist
- Replace the demo heuristic with a trained and evaluated model.
- Implement JWT issuance/validation and persistent user accounts in Spring Security.
- Restrict CORS, use environment variables/secrets, validate all inputs, and add audit logs.
- Add migrations, automated tests, monitoring, and authorization checks per project.
