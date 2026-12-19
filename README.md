# SAHAAYAGRID AI
## Resilient Hybrid Flood Coordination Command Center

**Connecting Relief. Saving Communities.**

---

# 🚀 LIVE WORKING PROTOTYPE

**Explore the deployed application directly:**

| Module | Live Link |
|---|---|
| 🌐 Main Landing Page | https://sahaayagrid-ai.netlify.app/ |
| 🆘 Help Seeker Portal | https://sahaayagrid-ai.netlify.app/web/help.html |
| 🖥️ Coordinator Control Room | https://sahaayagrid-ai.netlify.app/dashboard/index.html |
| ⚙️ Backend API | https://sahaayagrid-ai.onrender.com/api/v1/state |

**Source Code:**  
https://github.com/shaik-shekshavali/sahaayagrid--ai

> **Quick Demo:** Open the Main Landing Page and select either Help Seeker or Coordinator Dashboard to explore the working prototype.

---

## 1. Project Overview

SAHAAYAGRID AI is an AI-assisted, offline-first flood relief coordination prototype designed to connect people seeking emergency assistance with relief coordinators through a centralized digital platform.

The platform combines emergency reporting, GPS-based location capture, offline request storage, rule-based priority advisory, incident mapping and simulated relief coordination.

It provides two primary interfaces:

- Help Seeker Portal
- Coordinator Control Room

## 2. Problem Statement

During floods and other natural disasters, affected communities may experience difficulties in reporting emergencies, sharing accurate locations and receiving coordinated assistance.

Relief coordinators may also face challenges in monitoring incidents, tracking available resources and managing route information.

SAHAAYAGRID AI demonstrates a centralized digital platform to improve emergency information sharing and coordination.

## 3. Proposed Solution

The system provides two connected modules.

### A. Help Seeker Portal

- Submit emergency requests.
- Select emergency categories.
- Enter incident descriptions.
- Capture GPS location.
- Receive rule-based priority recommendations.
- Store requests offline.
- Synchronize saved requests when connectivity returns.
- Access multilingual voice assistance.

### B. Coordinator Control Room

- Monitor reported incidents.
- View incident locations on an interactive map.
- Review priority recommendations.
- Track incident statuses.
- Monitor simulated water availability.
- Reserve simulated relief resources.
- Demonstrate route closure and route planning.
- Review audit logs.

## 4. Key Features

### Emergency Management
- Emergency incident reporting.
- GPS-based location capture.
- Incident status tracking.

### Offline-First Functionality
- IndexedDB local request storage.
- Offline request queue.
- Request synchronization.

### AI-Assisted Priority Advisory
- Rule-based keyword analysis.
- Emergency priority classification.
- Risk-level recommendations.
- Suggested emergency categories.

### Coordinator Dashboard
- Interactive Leaflet map.
- Incident monitoring.
- Priority-based incident review.
- Status management.
- Audit trail.

### Flood Relief Simulation
- Water stock monitoring.
- Simulated water reservation.
- Flood route closure simulation.
- Simulated alternate route planning.
- Human coordinator approval requirement.

### Multilingual and Voice Support
- English, Telugu and Hindi language options.
- Browser-based voice input and voice briefing.

## 5. Software and Technology Stack

| Layer | Technology |
|---|---|
| Frontend | HTML5, CSS3, JavaScript |
| Backend | Node.js |
| Backend Framework | Express.js |
| Mapping | Leaflet.js |
| Offline Database | IndexedDB |
| Location | Browser Geolocation API |
| Voice Support | Web Speech API |
| Communication | REST API, JSON |
| Frontend Hosting | Netlify |
| Backend Hosting | Render |
| Version Control | Git |
| Repository | GitHub |
| Development Environment | Visual Studio Code |

## 6. System Architecture

The application follows a frontend-backend architecture.

### Architecture Flow

1. Help seekers access the web application through a browser.
2. Emergency information and location details are captured.
3. The application generates a rule-based priority advisory.
4. Requests can be stored locally when offline.
5. Stored requests are synchronized with the backend when connectivity returns.
6. The Node.js and Express backend manages supported API operations.
7. Coordinators access the dashboard to monitor incidents.
8. Supported resource and route operations are demonstrated through simulations.
9. Relevant actions are recorded in the audit log.

### Architecture Components

**Frontend Layer**
- Help Seeker interface.
- Coordinator dashboard.
- Interactive map.
- Offline storage.

**Backend Layer**
- Express REST API.
- Incident synchronization.
- Incident status management.
- Resource and route simulation.
- Audit logging.

**Deployment Layer**
- Netlify frontend hosting.
- Render backend hosting.
- GitHub source code management.

## 7. Working Model — Step-by-Step

### Step 1: Emergency Request Submission

The user opens the Help Seeker Portal, selects an emergency category and enters incident details.

### Step 2: GPS Location Capture

The browser Geolocation API requests permission and captures the user's coordinates.

### Step 3: Priority Analysis

The application performs rule-based keyword analysis and generates a priority recommendation.

### Step 4: Offline Request Storage

If internet connectivity is unavailable, the request can be stored locally using IndexedDB.

### Step 5: Request Synchronization

When connectivity returns, stored requests can be synchronized with the backend.

### Step 6: Coordinator Monitoring

The coordinator opens the dashboard and reviews reported incidents, locations and priority information.

### Step 7: Relief Resource Simulation

The dashboard demonstrates water stock monitoring and simulated resource reservation.

### Step 8: Route Coordination Simulation

The system demonstrates route closure and simulated alternate route planning.

### Step 9: Incident Tracking and Audit

Incident status changes and supported coordination actions are recorded in the audit log.

## 8. Backend API

**Base URL:**

https://sahaayagrid-ai.onrender.com/api/v1

**State Endpoint:**

`GET /state`

The endpoint returns:

- Simulation mode.
- Available water stock.
- Route status.
- Unmet demand.
- Incident records.
- Audit log.
- Last updated timestamp.

Other supported API endpoints are used by the frontend for incident synchronization, status updates and demonstration simulations.

## 9. Testing and Validation

The deployed prototype has been checked for:

| Test | Result |
|---|---|
| Main Landing Page | Passed |
| Help Seeker Portal | Passed |
| Coordinator Dashboard | Passed |
| Backend API Response | Passed |
| Emergency Incident Synchronization | Verified |
| Rule-Based Priority Analysis | Verified |
| GPS Coordinate Recording | Verified |
| Incident Status Updates | Verified |
| Water Stock Reservation Simulation | Verified |
| Route Planning Simulation | Verified |
| Audit Log Generation | Verified |

## 10. Advantages

- Centralized emergency information management.
- Browser-based access.
- Offline-first request storage.
- GPS-assisted incident reporting.
- Multilingual interaction support.
- Coordinator-controlled incident management.
- Demonstration of relief resource coordination.
- Audit-based monitoring of supported actions.

## 11. Limitations and Safety

This project is a demonstration prototype and not a production emergency response system.

- Priority analysis is rule-based and does not use a trained machine-learning model.
- Route planning is simulation-only.
- Water stock operations are simulated.
- GPS accuracy depends on device capability and permissions.
- The application does not perform real emergency dispatch.
- All response decisions require human coordinator review.

## 12. Future Scope

- Integration with official disaster management authorities.
- Real-time weather and flood data integration.
- Advanced AI-based incident classification.
- Live relief vehicle tracking.
- Secure authentication and role-based access.
- Integration with verified relief inventory systems.
- Improved multilingual voice assistance.
- Real-time notification services.
- Production-grade security and reliability.

## 13. Conclusion

SAHAAYAGRID AI demonstrates an integrated, offline-first approach to flood relief coordination by connecting emergency reporting with centralized coordinator monitoring.

Through GPS-based reporting, offline request handling, rule-based priority advisory, incident mapping and simulated relief operations, the prototype illustrates how digital technology can support organized emergency information management.

The project emphasizes human oversight, transparency and the potential for future integration with real disaster management systems.

---

**Project Title:** SAHAAYAGRID AI — Resilient Hybrid Flood Coordination Command Center

**Project Domain:** Disaster Management and Flood Relief Coordination

**Project Category:** AI-Assisted Emergency Management

**Project Type:** Working Web Application Prototype

**Tagline:** Connecting Relief. Saving Communities.
