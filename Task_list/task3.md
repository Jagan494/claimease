Excellent — this is where your project becomes **real backend engineering**.

Now we move to **DB + domain modeling**, which is **heavily asked in interviews**.

---

# 🟢 TASK 3: User Model + DB Integration

---

## 🧠 🧾 Business Need

In an insurance system (like Lincoln Financial Group):

* Every operation starts with a **user**
* Users have **roles**:

  * Agent (sells policies)
  * Customer (owns policies)
  * Admin (approves/rejects)

👉 Without a proper user model:

* No authentication ❌
* No authorization ❌
* No policy ownership ❌

---

## 🎯 Goal of Task 3

* Define **User entity**
* Connect your app to **PostgreSQL**
* Implement **repository layer with real DB queries**
* Integrate with your existing architecture

---

# 🧩 What You Will Build

👉 End-to-end flow:

```text
API → Controller → Service → Repository → PostgreSQL
```

---

# 🧱 STEP-BY-STEP IMPLEMENTATION

---

## 🔹 Step 1: DB Connection Setup

### What to do:

* Create `/config/db.js`

Use:

* pg

### Responsibility:

* Create connection pool
* Export it

---

## 🔹 Step 2: Create Users Table

Run in PostgreSQL:

```sql
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100),
    email VARCHAR(100) UNIQUE NOT NULL,
    password TEXT NOT NULL,
    role VARCHAR(20) CHECK (role IN ('agent', 'customer', 'admin')),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

---

## 🔹 Step 3: Model Layer

📁 `/models/userModel.js`

### What to do:

* Define structure (optional object/schema)

👉 This is mostly conceptual for SQL

---

## 🔹 Step 4: Repository Layer (IMPORTANT)

📁 `/repositories/userRepository.js`

### Implement:

* `createUser(userData)`
* `getUserByEmail(email)`
* `getUserById(id)`

👉 Use SQL queries

Example thinking:

```js
INSERT INTO users (...)
SELECT * FROM users WHERE email = $1
```

---

## 🔹 Step 5: Service Layer

📁 `/services/userService.js`

### Implement:

* `registerUser(data)`
* `findUserByEmail(email)`

### Responsibility:

* Call repository
* Apply business logic (basic for now)

---

## 🔹 Step 6: Controller Layer

📁 `/controllers/userController.js`

### Implement:

* Create test API:

```text
POST /users
GET /users/:id
```

👉 Just to verify DB integration

---

## 🔹 Step 7: Route Layer

📁 `/routes/userRoutes.js`

* Map routes → controller

---

## 🔹 Step 8: Connect Everything

* Import routes into app
* Test via Postman

---

# ✅ ACCEPTANCE CRITERIA (STRICT)

---

## 🔹 DB Connection

* [ ] PostgreSQL is connected successfully
* [ ] Connection uses pool (not single connection)
* [ ] App does not crash on DB connect

---

## 🔹 Users Table

* [ ] Table exists in DB
* [ ] `email` is unique
* [ ] `role` is restricted (agent/customer/admin)

---

## 🔹 Repository Layer

* [ ] Contains SQL queries
* [ ] No business logic inside
* [ ] Uses parameterized queries (no SQL injection)

Example:

```js
WHERE email = $1
```

---

## 🔹 Service Layer

* [ ] Calls repository functions
* [ ] Handles basic validations (if needed)
* [ ] Does NOT use req/res

---

## 🔹 Controller Layer

* [ ] Handles request/response only
* [ ] Calls service
* [ ] Returns JSON response

---

## 🔹 API Functionality

### POST /users

* [ ] Creates user in DB
* [ ] Returns created user

---

### GET /users/:id

* [ ] Fetches user from DB
* [ ] Returns user data

---

## 🔹 Data Flow

* [ ] Flow is strictly:

```text
Route → Controller → Service → Repository → DB
```

---

## 🔹 Error Handling

* [ ] Duplicate email handled properly
* [ ] Invalid input handled
* [ ] DB errors do not crash app

---

## 🔹 Security (Basic)

* [ ] No raw string SQL queries
* [ ] Uses parameterized queries

---

# 🧠 Technical Thinking (VERY IMPORTANT)

---

## 🔸 Why Repository Layer Matters

👉 Tomorrow if DB changes:

* Only repository changes
* Service/controller stay same

---

## 🔸 Why Parameterized Queries

👉 Prevent SQL injection:

```sql
WHERE email = $1
```

---

## 🔸 Why Role Field

👉 Enables:

* Authorization (Task 5)
* Business workflows

---

# 🧪 Self-Test (Before You Say Done)

* Can you insert user from API?
* Can you fetch user by ID?
* Does duplicate email fail?
* Is controller clean (no SQL)?

---

# 🚨 Common Mistakes

* ❌ Writing SQL in controller
* ❌ Not using parameterized queries
* ❌ Mixing business logic in repo
* ❌ Not handling DB errors

---

# 🧠 Interview One-Liner

> “I implemented a user module with PostgreSQL using a repository pattern, ensuring data consistency, query safety, and clean separation of concerns.”

---

# 🔜 Next

After this:

👉 “Task 3 done”

Then we move to:

🔥 **Task 4 (Authentication — JWT + bcrypt)**
👉 This is **VERY IMPORTANT for interviews**

---

If you get stuck:

* Paste your repo/service code
* I’ll review like real interviewer 👍
