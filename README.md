# Use Case on Web-Based Integrated Project Monitoring Platform

An AI/ML-powered web-based platform designed to monitor, analyze, and track the progress of Central Sector Infrastructure Projects. The system transforms monthly project progress reports into meaningful insights using predictive analytics, risk assessment, interactive dashboards, and explainable machine learning.

## 🚀 Project Overview

The Web-Based Integrated Project Monitoring Platform aims to improve the monitoring and management of large-scale infrastructure projects by identifying potential delays, cost overruns, and implementation risks at an early stage.

The platform provides a centralized dashboard where administrators and authorized users can monitor project progress, analyze performance, view risk scores, and receive AI-generated recommendations.

It uses historical project data and machine learning techniques to predict potential project risks and support better decision-making.

## 🎯 Objectives

- Centralize infrastructure project monitoring and reporting.
- Track project progress through monthly updates.
- Identify potential project delays and cost overruns.
- Generate AI/ML-based project risk scores.
- Provide explainable predictions using SHAP.
- Display project information through interactive dashboards.
- Assist decision-makers with AI-powered insights.
- Improve transparency and efficiency in project management.

## ✨ Key Features

### 1. Project Management
- Maintain centralized project information.
- Track project status and completion percentage.
- Monitor project timelines and financial progress.
- Store monthly project progress reports.

### 2. Interactive Dashboard
- Display total projects and their current status.
- Visualize project progress and performance.
- Show delayed and high-risk projects.
- Present graphical reports and analytics.

### 3. AI/ML-Based Risk Prediction
- Predict the possibility of project delays.
- Identify projects requiring immediate attention.
- Calculate project risk scores.
- Generate early-warning alerts.

### 4. Explainable AI (XAI)
- Use SHAP (SHapley Additive exPlanations) to explain model predictions.
- Identify important factors affecting project risk.
- Improve transparency and interpretability of ML results.

### 5. AI Assistant
- Provide project-related insights.
- Help users understand project risks.
- Answer project monitoring-related queries.
- Generate recommendations based on available project information.

### 6. User Authentication and Authorization
- Secure login and authentication.
- Role-Based Access Control (RBAC).
- JWT-based authorization.
- Restrict access according to user roles.

### 7. Data Visualization and Mapping
- Display project statistics using charts.
- Visualize project locations using interactive maps.
- Monitor project performance geographically.

## 🛠️ Technology Stack

| Component | Technology |
|---|---|
| Frontend | React.js, Vite |
| Styling | Tailwind CSS |
| Charts | Recharts |
| Maps | Leaflet |
| Backend | Java, Spring Boot |
| Security | Spring Security, JWT |
| AI/ML Service | Python, FastAPI |
| Machine Learning | Scikit-learn, XGBoost |
| Explainable AI | SHAP |
| Database | PostgreSQL |
| API Communication | REST API |
| Version Control | Git, GitHub |

## 🏗️ System Architecture

The platform follows a modular architecture consisting of three major layers:

1. **Frontend Layer:** React-based user interface for project monitoring, dashboards, reports, and visualizations.
2. **Backend Layer:** Spring Boot manages business logic, authentication, authorization, project records, and REST APIs.
3. **AI/ML Layer:** FastAPI connects the machine learning models with the backend to generate predictions, risk scores, and explainable insights.

### System Workflow

1. Users log in to the platform.
2. Project information and monthly progress reports are submitted.
3. The backend validates and stores the information in PostgreSQL.
4. Relevant project data is sent to the AI/ML service.
5. The trained ML model predicts project risks.
6. SHAP explains the important factors influencing predictions.
7. Results are displayed on the dashboard.
8. Users receive risk alerts and project monitoring insights.

## 📂 Project Structure

```text
Use_Case_Web_Based_Integrated_Project_Monitoring/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── assets/
│   │   └── App.jsx
│   ├── package.json
│   └── vite.config.js
│
├── backend/
│   ├── src/
│   │   └── main/
│   │       ├── java/
│   │       └── resources/
│   └── pom.xml
│
├── ml-service/
│   ├── models/
│   ├── datasets/
│   ├── notebooks/
│   ├── app/
│   └── requirements.txt
│
├── docs/
│   ├── project-report/
│   └── diagrams/
│
├── .gitignore
└── README.md
```

*Note: This is the proposed project structure; adjust folder and file names according to the actual implementation.*

## ⚙️ Installation and Setup

### Prerequisites

Install the following tools before running the project:

- Node.js and npm
- Java JDK 17 or later
- Maven
- Python 3.10 or later
- PostgreSQL
- Git

### 1. Clone the Repository

```bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
cd Use_Case_Web_Based_Integrated_Project_Monitoring
```

### 2. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

### 3. Backend Setup

```bash
cd backend
mvn clean install
mvn spring-boot:run
```

### 4. AI/ML Service Setup

```bash
cd ml-service
python -m venv venv
```

Activate the virtual environment:

**Windows:**
```bash
venv\Scripts\activate
```

**Linux/Mac:**
```bash
source venv/bin/activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Run the FastAPI service (assuming the application entry point is `app.main`):

```bash
uvicorn app.main:app --reload
```

### 5. Database Configuration

- Install and start PostgreSQL.
- Create a database for the project.
- Configure database credentials in the backend application properties.
- Configure the database connection and required tables.

## 🔐 Security

The platform incorporates:

- JWT-based authentication.
- Spring Security integration.
- Role-Based Access Control.
- Secure REST API endpoints.
- Input validation and controlled access to project data.

## 📊 Expected Outcomes

- Improved project monitoring and tracking.
- Early identification of project implementation risks.
- Better understanding of delays and cost overruns.
- Data-driven decision-making.
- Increased transparency and accountability.
- More efficient management of infrastructure projects.

## 🔮 Future Enhancements

- Integration with real-time government project monitoring data.
- Advanced deep learning-based risk prediction.
- Automated email and SMS notifications.
- AI-generated project summary reports.
- Integration with additional government data sources.
- Mobile application support.
- Advanced geospatial analytics.

## 👨‍💻 Project Team

**Project Title:** Use Case on Web-Based Integrated Project-Monitoring Platform

**Team Members:**
- Jai Tambi – Team Leader
- Kushagra Srivastav – Team Member
- Mukund Rathod – Team Member
- Kanishk Jain – Team Member

**Project Guide:** Mrs. Shailaja Kumari

**Domain:** Artificial Intelligence & Machine Learning (AI/ML), Web Development

## 📜 License

This project is developed for academic and educational purposes. All rights reserved by the project team unless otherwise specified.

---

**Built with ❤️ using React, Spring Boot, Python, Machine Learning, and PostgreSQL.**
