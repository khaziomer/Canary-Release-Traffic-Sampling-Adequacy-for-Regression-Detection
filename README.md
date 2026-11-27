# Canary Release Traffic Sampling Adequacy for Regression Detection

A full-stack e-commerce application integrated with a **Canary Release Traffic Management System** to evaluate new software releases, monitor performance, detect regressions, and automatically roll back traffic when performance degradation is identified.

The project demonstrates how canary deployment helps reduce release risks by gradually exposing a new application version to a controlled percentage of production traffic while maintaining a stable baseline version.

## 🚀 Project Overview

This project implements a canary deployment architecture with three major components:

- **Baseline Backend:** Handles requests using the stable application version.
- **Canary Backend:** Runs a newer application version that is tested with a controlled percentage of traffic.
- **Traffic Router:** Distributes incoming requests between baseline and canary versions, monitors canary latency, and triggers automatic rollback when a performance regression is detected.

The application also includes a React-based e-commerce frontend with user registration, login, shopping cart, and order-related pages.

## ✨ Key Features

- Full-stack e-commerce application.
- Separate baseline and canary backend instances.
- Configurable percentage-based traffic distribution.
- Randomized traffic sampling between backend versions.
- Canary response latency monitoring.
- Automatic regression detection.
- Automatic rollback when the average canary latency exceeds the configured threshold.
- Traffic distribution and performance statistics.
- User registration and login.
- Shopping cart with persistent local storage.

## 🏗️ System Architecture

```text
                 React Frontend
                       |
                       |
                Traffic Router
                 Port: 8083
                       |
              Traffic Distribution
                /            \
               /              \
        Baseline Backend    Canary Backend
          Port: 8081          Port: 8082
               |                 |
               |                 |
          MySQL Database    MySQL Database
```

### How It Works

1. The user interacts with the e-commerce frontend.
2. Login requests are sent to the Traffic Router.
3. The router distributes requests between baseline and canary backends according to the configured traffic percentage.
4. The router measures canary response latency.
5. After at least five canary samples, the router checks whether average canary latency exceeds 300 ms.
6. If the threshold is exceeded, regression is detected and canary traffic is automatically reduced to 0%.
7. All subsequent login requests are routed to the baseline backend until the router is restarted.

## 🛠️ Technology Stack

| Component | Technologies |
|---|---|
| Frontend | React 19, JavaScript, CSS3 |
| Frontend Tooling | Vite 6 |
| Backend | Java 17, Spring Boot |
| API | REST APIs |
| Database | MySQL |
| ORM | Spring Data JPA, Hibernate |
| Build Tool | Maven |
| Traffic Management | Spring Boot, RestTemplate |
| Version Control | Git, GitHub |

## 📂 Project Structure

```text
Canary-Release-Traffic-Sampling-Adequacy/
│
├── cp-frontend/
│   └── fsad-project/
│       └── fsad-project/
│           ├── public/
│           ├── src/
│           │   ├── components/
│           │   ├── context/
│           │   ├── pages/
│           │   └── styles/
│           ├── package.json
│           └── vite.config.js
│
├── cp-backend/
│   └── src/
│
├── cp-backend-baseline/
│   └── src/
│
├── cp-backend-canary/
│   └── src/
│
└── traffic-router/
    └── traffic-router/
        └── src/
```

## ⚙️ Configuration

### Default Service Ports

| Service | Port |
|---|---:|
| React Frontend | 5173 |
| Baseline Backend | 8081 |
| Canary Backend | 8082 |
| Traffic Router | 8083 |

### Canary Configuration

The traffic router currently uses the following default settings:

- Initial canary traffic: 10%
- Latency threshold: 300 ms
- Minimum canary samples: 5
- Automatic rollback: Enabled

These values are configured in the `TrafficRouterController` class.

## ▶️ Getting Started

### Prerequisites

Make sure you have installed:

- Java 17
- Maven
- Node.js and npm
- MySQL
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/khaziomer/Canary-Release-Traffic-Sampling-Adequacy-for-Regression-Detection.git
```

Navigate into the project:

```bash
cd Canary-Release-Traffic-Sampling-Adequacy-for-Regression-Detection
```

### 2. Configure MySQL

Create the database:

```sql
CREATE DATABASE cp_db;
```

Update the database username and password in the `application.properties` files of the backend services to match your local MySQL configuration.

### 3. Start the Baseline Backend

```bash
cd cp-backend-baseline
mvn spring-boot:run
```

### 4. Start the Canary Backend

Open another terminal:

```bash
cd cp-backend-canary
mvn spring-boot:run
```

### 5. Start the Traffic Router

Open another terminal:

```bash
cd traffic-router/traffic-router
mvn spring-boot:run
```

### 6. Start the Frontend

Open another terminal:

```bash
cd cp-frontend/fsad-project/fsad-project
npm install
npm run dev
```

Open the frontend at:

http://localhost:5173

## 📡 Traffic Router API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/users/login` | Routes login requests to baseline or canary |
| GET | `/api/router/config` | Retrieves current canary configuration |
| POST | `/api/router/config?percentage=20` | Updates canary traffic percentage |
| GET | `/api/router/stats` | Retrieves traffic and latency statistics |

### Example: Update Canary Traffic

```bash
curl -X POST "http://localhost:8083/api/router/config?percentage=20"
```

### Example: View Traffic Statistics

```bash
curl http://localhost:8083/api/router/stats
```

### Example: View Router Configuration

```bash
curl http://localhost:8083/api/router/config
```

## 📊 Regression Detection and Rollback

The traffic router continuously measures the response latency of requests routed to the canary backend.

The current implementation uses:

- A 300 ms average latency threshold.
- A minimum of five canary latency samples.

When the average canary latency exceeds the threshold after the minimum sample count is reached, the router:

1. Identifies a potential performance regression.
2. Triggers the rollback mechanism.
3. Sets canary traffic to 0%.
4. Routes subsequent login requests to the baseline backend.

This helps demonstrate how performance monitoring and controlled traffic sampling can reduce the impact of problematic software releases.

## 🎯 Project Objective

The primary objective is to demonstrate the role of canary deployments and traffic sampling in identifying performance regressions before a new software release is fully adopted.

By comparing a stable baseline version with a canary version, the system provides a practical demonstration of controlled deployment, performance monitoring, and automated rollback.

## 👨‍💻 Author

**Omer Mohiuddin Khazi**

GitHub: [@khaziomer](https://github.com/khaziomer)

---

*Developed as an academic project exploring canary releases, traffic sampling, and regression detection.*
