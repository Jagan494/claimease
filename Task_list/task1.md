Perfect — this is exactly how real teams work.
We’ll treat each task like a **Jira story** with:

* ✅ **Business Need (Why this exists)**
* ✅ **Acceptance Criteria (What defines “done”)**
* ✅ **Technical Notes (How you should think while coding)**

---

# 🟢 TASK 1: Base Server + Health Endpoint + Middleware

---

## 🧠 🧾 Business Need

In a real insurance system (like Lincoln Financial Group), every backend service must:

* Be **reachable and testable**
* Provide a **health endpoint** for monitoring systems
* Log incoming requests for **audit & debugging**

👉 Without this:

* Ops team cannot monitor system health
* Debugging production issues becomes very hard
* No visibility into incoming traffic

---

## 🎯 Goal of This Task

Build the **foundation service layer** that:

* Starts the server
* Handles incoming requests
* Logs basic request details
* Exposes a health check endpoint

---

# ✅ Acceptance Criteria

### 🔹 Server Setup

* [ ] Server starts successfully on a configurable port (e.g., 3000)
* [ ] Console shows a startup message (e.g., “Server running on port X”)

---

### 🔹 Health Endpoint

* [ ] `GET /health` endpoint is available
* [ ] Returns HTTP **200**
* [ ] Response format:

```json
{
  "status": "UP",
  "timestamp": "<current timestamp>"
}
```

* [ ] Endpoint works without authentication

---

### 🔹 Request Logging Middleware

* [ ] Every incoming request is logged
* [ ] Log must include:

  * HTTP method (GET/POST/etc.)
  * URL
  * Timestamp
* [ ] Logging happens **before route execution**

Example log:

```
[INFO] 2026-04-08T10:00:00Z - GET /health
```

---

### 🔹 Basic Error Handling (Minimal for now)

* [ ] If any route throws error → return:

```json
{
  "error": "Internal Server Error"
}
```

* [ ] HTTP status = 500

---

### 🔹 Folder Structure Alignment

* [ ] Middleware is placed in `/middlewares`
* [ ] Routes are separated (not everything in app.js)

---

# 🧠 Technical Notes (Think Like Engineer)

### 🔸 Why Health Endpoint?

* Used by:

  * Load balancers
  * Monitoring tools
* Helps detect:

  * Server crash
  * Dependency failure (later you can extend)

---

### 🔸 Why Logging First?

* In real systems:

  * Logs = **primary debugging tool**
* Later you will:

  * Add correlation ID
  * Add structured logging

---

### 🔸 Middleware Flow Understanding

You should clearly understand:

```
Request → Logger Middleware → Route → Response
```

---

# 🧪 How You Validate Yourself

Before moving to Task 2:

### Test 1:

* Call `/health`
* Check response + logs

### Test 2:

* Hit any unknown route
* Should not crash server

### Test 3:

* Check logs for multiple requests

---

# 🚨 Common Mistakes to Avoid

* ❌ Logging after response (should be before)
* ❌ Hardcoding port
* ❌ Writing everything in one file
* ❌ No error handling at all

---

# 🧠 Interview Mapping

After this task, you should be able to say:

> “I set up a Node.js service with middleware-based request handling, logging, and health monitoring endpoints.”

---

# 🔜 Next

Once you complete this, tell me:



👉 “Task 1 done”

I’ll give you **Task 2 (Architecture)** with same level of clarity.
