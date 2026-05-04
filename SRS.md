# Software Requirements Specification (SRS)
## Smart Lab Equipment Handling and Damage Reporting System (SECp)

### 1. Introduction

#### 1.1 Purpose
The purpose of this Software Requirements Specification (SRS) document is to detail the functional and non-functional requirements for the "Smart Lab Equipment Handling and Damage Reporting System" (SECp). This document will serve as a guide for developers, administrators, and stakeholders to understand the system's capabilities, architecture, and expected behavior.

#### 1.2 Scope
The SECp system is a web-based full-stack application designed to manage laboratory equipment within an educational or research institution. It tracks the inventory of equipment, manages the lifecycle of equipment issuance and returns, handles role-based access for different types of users (Admin, Staff, Student), and provides a robust damage reporting and tracking workflow. It replaces manual or spreadsheet-based tracking methods with a centralized, automated platform.

#### 1.3 Intended Audience
- **Developers:** For future feature implementation and system maintenance.
- **Administrators/Lab Managers:** To understand the system's management capabilities.
- **Staff/Instructors:** To understand how to manage student equipment transactions.
- **Students:** To understand how to interact with the system for lab usage.

---

### 2. Overall Description

#### 2.1 Product Perspective
The system is built as a distinct, standalone web application. It operates on a client-server architecture, where the frontend (React) communicates with a centralized backend API (Node.js/Express) connected to a NoSQL database (MongoDB). 

#### 2.2 User Classes and Characteristics
The system defines three primary roles with distinct privileges:
1. **Admin:** Has unrestricted access to the entire system. Responsible for managing users, managing equipment catalogs, overseeing damage reports, and reviewing system activity logs.
2. **Staff:** Acts as an intermediary between students and the lab. Can issue and return equipment on behalf of students, report damages, and view their dashboard.
3. **Student:** End-users of the lab. Can view available equipment, their transaction history, and report any damages to equipment they have used.

#### 2.3 Operating Environment
- **Frontend:** Modern web browsers (Chrome, Firefox, Safari, Edge).
- **Backend Environment:** Node.js runtime environment.
- **Database:** MongoDB (Local or Cloud/Atlas).

---

### 3. System Features

#### 3.1 Authentication & Authorization
- **FR 1.1:** The system shall allow users to log in using an email and password.
- **FR 1.2:** The system shall encrypt user passwords before storing them in the database.
- **FR 1.3:** The system shall provide role-based access control (RBAC), restricting UI routes and API endpoints based on the authenticated user's role (Admin, Staff, Student).

#### 3.2 Equipment Management
- **FR 2.1:** Admins shall be able to add new equipment categories and specific physical items (Unique IDs) to the inventory.
- **FR 2.2:** The system shall track the condition (`good`, `fair`, `damaged`) and status (`available`, `issued`, `maintenance`) of every unique physical item.
- **FR 2.3:** Admins and Staff shall be able to view the total and available quantities of equipment.
- **FR 2.4:** Admins shall be able to edit or remove equipment details from the catalog.

#### 3.3 Transaction Handling (Issue/Return)
- **FR 3.1:** Staff and Admins shall be able to issue specific equipment items (via Unique ID) to students.
- **FR 3.2:** The system shall record the `issueDate`, `expectedReturn` date, and the `issuedBy` personnel for every transaction.
- **FR 3.3:** Staff and Admins shall be able to process the return of equipment, updating the transaction status to `returned`.
- **FR 3.4:** The system shall automatically update an item's status to `issued` upon checkout and back to `available` upon return.
- **FR 3.5:** The system shall track and display overdue transactions.

#### 3.4 Damage Reporting
- **FR 4.1:** Students and Staff shall be able to report damages for specific equipment items (Unique IDs).
- **FR 4.2:** A damage report shall include a description and an optional image URL.
- **FR 4.3:** Newly submitted damage reports shall have a `pending` status.
- **FR 4.4:** Admins shall have a dedicated dashboard to review, verify, and resolve damage reports.
- **FR 4.5:** Verification of a damage report by an Admin shall update the respective equipment item's condition to `damaged` or trigger a maintenance status.

#### 3.5 Audit & Activity Logs
- **FR 5.1:** The system shall maintain an activity log tracking significant actions (e.g., equipment added, item issued, damage verified).
- **FR 5.2:** Admins shall be able to view these activity logs for auditing and accountability purposes.

---

### 4. Non-Functional Requirements

#### 4.1 Security
- **Authentication:** JWT (JSON Web Tokens) must be used for secure session management.
- **Data Protection:** Passwords must be hashed using bcrypt or a similar strong algorithm.
- **Input Validation:** Backend APIs must validate and sanitize inputs to prevent injection attacks.

#### 4.2 Performance
- The UI should be responsive and load within an acceptable timeframe (e.g., < 2 seconds for primary dashboards).
- Database queries should be optimized, utilizing virtual fields efficiently for real-time quantity calculations without heavy aggregations.

#### 4.3 Usability
- The user interface must be intuitive, modern, and clearly distinguish between different actions.
- Provide feedback (toast notifications, alerts) on successful or failed actions (e.g., "Equipment issued successfully").

---

### 5. Database Schema (Data Models)

#### 5.1 User
- `name` (String)
- `email` (String, Unique)
- `password` (String, Hashed)
- `role` (Enum: 'admin', 'staff', 'student')

#### 5.2 Equipment
- `name` (String)
- `category` (String)
- `description` (String)
- `items`: Array of sub-documents
  - `uniqueId` (String, Unique - e.g., "MAC-1")
  - `condition` (Enum: 'good', 'fair', 'damaged')
  - `status` (Enum: 'available', 'issued', 'maintenance')
- *Virtuals*: `totalQty`, `availableQty`

#### 5.3 Transaction
- `studentId` (Reference to User)
- `equipmentId` (Reference to Equipment)
- `itemUniqueId` (String)
- `issueDate` (Date)
- `expectedReturn` (Date)
- `returnDate` (Date, nullable)
- `status` (Enum: 'issued', 'returned', 'overdue')
- `issuedBy` (Reference to User)
- `notes` (String)

#### 5.4 DamageReport
- `userId` (Reference to User)
- `equipmentId` (Reference to Equipment)
- `itemUniqueId` (String)
- `description` (String)
- `imageUrl` (String)
- `status` (Enum: 'pending', 'verified', 'resolved')
- `verifiedBy` (Reference to User)

---

### 6. Technology Stack
- **Frontend:** React.js, Vite/CRA, React Router DOM, Axios for API calls, CSS/Tailwind for styling.
- **Backend:** Node.js, Express.js.
- **Database:** MongoDB, Mongoose ODM.
- **Authentication:** JWT, bcryptjs.
