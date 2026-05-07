# 🛡️ FinShield: Employee Compliance Portal

A full-stack enterprise web application designed to automate and track employee financial and ethical disclosures (like vendor gifts, personal trades, and outside business activities). It replaces manual spreadsheet tracking with a secure dashboard.

## ✨ Key Features

- **🎯 Dynamic Angular Dashboard** - Real-time compliance tracking with intuitive UI
- **⚡ Java RESTful API** - Robust backend services for data management
- **🔄 Automated Data Binding** - Seamless frontend-backend integration
- **💾 In-Memory Database** - Fast, reliable H2 database for development

## 🛠️ Technology Stack

### Frontend
- **Angular (v16+)** - Modern TypeScript-based framework
- **TypeScript** - Type-safe JavaScript superset
- **HTML5/CSS3** - Semantic markup and responsive styling
- **RxJS** - Reactive programming for asynchronous operations

### Backend
- **Java 17** - Latest LTS Java platform
- **Spring Boot 3.2.x** - Enterprise application framework
- **Spring Web** - RESTful API development
- **Spring Data JPA (Hibernate)** - Database ORM and persistence
- **Lombok** - Code generation and boilerplate reduction

### Database & Tools
- **H2 In-Memory Database** - Lightweight database for development
- **Maven** - Dependency management and build automation
- **NPM** - Node.js package management

## 🚀 How to Run Locally

### Prerequisites
- Java 17 or higher
- Node.js 16+ and NPM
- Maven 3.6+

### Setup Instructions

1. **Clone the repository**
```bash
git clone <repository-url>
cd FinShield-Suite
```

2. **Run the Backend**
```bash
cd backend
./mvnw spring-boot:run
```

3. **Run the Frontend** (in a new terminal)
```bash
cd frontend
npm install
npm start
```

4. **Access the Application**
- Frontend: http://localhost:4200
- Backend API: http://localhost:8080

## 📁 Project Architecture

```
FinShield-Suite/
├── backend/
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/
│   │   │   │   └── com/
│   │   │   │       └── finshield/
│   │   │   │           ├── controller/
│   │   │   │           ├── service/
│   │   │   │           ├── repository/
│   │   │   │           ├── model/
│   │   │   │           └── FinShieldApplication.java
│   │   │   └── resources/
│   │   │       ├── application.properties
│   │   │       └── data.sql
│   │   └── test/
│   └── pom.xml
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   │   ├── components/
│   │   │   ├── services/
│   │   │   ├── models/
│   │   │   ├── app.module.ts
│   │   │   └── app.component.ts
│   │   ├── assets/
│   │   └── environments/
│   ├── package.json
│   └── angular.json
└── README.md
```

## 🔮 Future Enhancements

- **🔐 Spring Security (JWT)** - Implement authentication and authorization
- **🗄️ PostgreSQL Migration** - Transition to production-grade database
- **📊 Spring Batch Integration** - Automated reporting and scheduled tasks
- **🌐 Multi-tenant Support** - Scale for enterprise deployment
- **📱 Mobile Responsive Design** - Enhanced mobile experience

## 🏢 Enterprise Ready

Built with enterprise-grade standards, this application is designed for financial institutions requiring robust compliance tracking and audit trails. The modular architecture ensures scalability and maintainability for production environments.