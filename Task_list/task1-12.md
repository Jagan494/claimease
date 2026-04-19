Here’s a **refined Jira‑story style summary for Tasks 1–12**. Each task includes **Business Need, Goal, Acceptance Criteria, and Coverage** so you can copy them directly into your documentation.

---

# 🟢 Task 1: Base Server + Health Endpoint + Middleware
**Business Need**: System must be reachable, monitored, and auditable.  
**Goal**: Create a Node.js server with health check and logging.  
**Acceptance Criteria**:
- Server starts on configurable port, logs startup message.  
- `GET /health` returns `{status:"UP", timestamp:<current>}` with HTTP 200.  
- Middleware logs method, URL, timestamp before route execution.  
- Errors return `{error:"Internal Server Error"}` with HTTP 500.  
- Folder structure separates routes and middleware.  
**Coverage**: Foundation service layer, monitoring, basic error handling.

---

# 🟡 Task 2: Layered Architecture (Controller → Service → Repository)
**Business Need**: Separation of concerns for scalability and maintainability.  
**Goal**: Refactor into layered architecture.  
**Acceptance Criteria**:
- Controllers only handle `req`/`res`.  
- Services contain business logic, call repositories.  
- Repositories handle DB access only.  
- Routes map endpoints to controllers.  
- Data flow strictly Route → Controller → Service → Repository.  
- Errors propagate to global middleware.  
**Coverage**: Clean architecture, reusability, interview‑ready structure.

---

# 🟠 Task 3: User Model + PostgreSQL Integration
**Business Need**: Persist user data securely.  
**Goal**: Create user model and integrate PostgreSQL.  
**Acceptance Criteria**:
- Users table created with constraints (id, email unique, password hashed later).  
- Repository functions for CRUD operations.  
- Service layer abstracts DB logic.  
- Controller exposes basic user APIs.  
**Coverage**: Database integration, schema design, persistence layer.

---

# 🔐 Task 4: Authentication + Validation
**Business Need**: Secure access to APIs.  
**Goal**: Implement signup, login, JWT, and request validation.  
**Acceptance Criteria**:
- Passwords hashed with bcrypt.  
- Login returns JWT with `userId` and `role`.  
- JWT expiry enforced.  
- Auth middleware verifies token, attaches user.  
- Protected routes require valid token.  
- Joi validation applied to signup/login.  
**Coverage**: Authentication, validation, security best practices.

---

# 🔐 Task 5: Role-Based Access Control (RBAC)
**Business Need**: Enforce permissions by role.  
**Goal**: Middleware to restrict access based on role.  
**Acceptance Criteria**:
- JWT payload includes role.  
- Role middleware checks `req.user.role`.  
- Agent-only APIs reject others with 403.  
- Admin-only APIs restricted.  
- Customer APIs limited to own data.  
- Middleware order: auth → role → controller.  
**Coverage**: Authorization, RBAC, clean separation.

---

# 📜 Task 6: Policy Lifecycle Management
**Business Need**: Policies must follow controlled state transitions.  
**Goal**: Enforce valid lifecycle transitions.  
**Acceptance Criteria**:
- Valid transitions: pending→active, active→lapsed/matured, lapsed→active, matured→no change.  
- Invalid transitions rejected.  
- Only admin can update status.  
- DB reflects updated status with timestamps.  
**Coverage**: Domain logic, state machine thinking.

---

# 📝 Task 7: Create Policy API (Agent Only)
**Business Need**: Agents create policies linked to customers.  
**Goal**: Secure, validated policy creation.  
**Acceptance Criteria**:
- Only agents can access `POST /policies`.  
- Valid customerId required (role=customer).  
- Validations: premiumAmount > 0, frequency valid, startDate < maturityDate.  
- Unique policy number generated.  
- Default status = pending.  
- Invalid inputs rejected, no partial inserts.  
**Coverage**: Policy creation, validation, RBAC enforcement.

---

# 📊 Task 8: Policy Retrieval APIs
**Business Need**: Different roles need different views.  
**Goal**: Single endpoint with role‑based behavior and filters.  
**Acceptance Criteria**:
- `GET /policies` returns own policies for customers, all policies for agent/admin.  
- Filters supported: status, frequency.  
- Multiple filters combinable.  
- Customer cannot override userId.  
- Response returns array of policies.  
**Coverage**: Secure data retrieval, dynamic filtering.

---

# 💳 Task 9: Premium Payment System
**Business Need**: Record and track payments linked to policies.  
**Goal**: Payment API with ownership validation.  
**Acceptance Criteria**:
- Payments table created (id, policy_id, amount, status, created_at).  
- `POST /payments` restricted to customers.  
- Validations: policy exists, belongs to user, status=active.  
- Payment record created with status=pending.  
- Payment result simulated → success/failed.  
- Status updated accordingly.  
**Coverage**: Transaction modeling, ownership validation.

---

# 🔄 Task 10: Payment Retry Logic
**Business Need**: Payments must retry on failure.  
**Goal**: Implement retry mechanism with capped attempts.  
**Acceptance Criteria**:
- Failed payments retried up to MAX_RETRY (e.g., 3).  
- `retry_count` tracked in DB.  
- Retry stops after max attempts.  
- Final state = success or failed.  
- No infinite loops.  
**Coverage**: Reliability, resilience, retry handling.

---

# 📦 Task 11: Async Payment Processing (Queue Integration)
**Business Need**: Decouple API from payment processing.  
**Goal**: Queue‑based architecture with RabbitMQ.  
**Acceptance Criteria**:
- Payment API validates request, pushes message to queue, returns immediately.  
- Worker consumes messages, processes payment, applies retry logic.  
- DB updated with final status.  
- API remains fast, non‑blocking.  
- Messages not lost; failed processing retried.  
- Logs show message sent, received, retries, final status.  
**Coverage**: Async processing, scalability, fault tolerance.

---

# 🟥 Task 12: Dead Letter Queue (DLQ)
**Business Need**: Handle failed messages safely.  
**Goal**: Configure DLX/DLQ for failed payment jobs.  
**Acceptance Criteria**:
- Main queue created with DLX arguments.  
- DLQ bound to DLX with routing key.  
- Consumer `nack(requeue=false)` sends failed messages to DLQ.  
- DLQ consumer logs, retries, or escalates failed jobs.  
- Audit trail maintained for failures.  
- Alerts triggered if DLQ grows.  
**Coverage**: Reliability, failure isolation, monitoring.

---

👉 With this refined set, you now have **Tasks 1–12 documented in Jira‑story style**: Business Need, Goal, Acceptance Criteria, and Coverage. This makes your project documentation consistent and interview‑ready.

Would you like me to also prepare **Task 13–18 (Redis, performance, logging, AWS, system design)** in the same format so you have the full roadmap ahead?