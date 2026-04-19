Perfect — this is exactly how real teams work 👍
I’ll structure Task 7 like a **clean Jira story** (no solution code).

---

# 🧾 TASK 7: Create Policy API (Agent Only)

---

## 🧠 🧾 Business Need

In an insurance system (like Lincoln Financial Group):

* Policies must be created **only by authorized agents**
* Policies must be **linked to valid customers**
* System must enforce:

  * Data correctness
  * Business rules
  * Default lifecycle state

👉 Without this:

* Invalid policies get created ❌
* Wrong users assigned ❌
* System integrity breaks ❌

---

# 🎯 Goal

Build a **secure, validated Create Policy API** that:

* Allows agents to create policies
* Links policy to a valid customer
* Applies business rules before DB insert

---

# 📌 API DETAILS

---

## 🔹 Endpoint

```text
POST /policies
```

---

## 🔹 Access Control

* Only users with role:

```text
agent
```

---

## 🔹 Headers

```text
Authorization: Bearer <token>
Content-Type: application/json
```

---

## 🔹 Request Payload

```json
{
  "customerId": 5,
  "premiumAmount": 15000,
  "frequency": "monthly",
  "startDate": "2026-04-10",
  "maturityDate": "2036-04-10"
}
```

---

# 🧩 INSTRUCTIONS (IMPLEMENTATION GUIDELINES)

---

## 🔹 Layered Flow (MANDATORY)

```text
Route → Controller → Service → Repository → DB
```

---

## 🔹 Controller Responsibilities

* Read request body
* Call service
* Return response
* NO business logic

---

## 🔹 Service Responsibilities (IMPORTANT)

You must handle:

### 1. Customer Validation

* Check if user exists
* Ensure role = `customer`

---

### 2. Business Validation

* premiumAmount > 0
* frequency is valid (`monthly` or `yearly`)

---

### 3. Date Validation

* startDate < maturityDate

---

### 4. Policy Creation Rules

* Generate unique `policy_number`
* Set default:

```text
status = "pending"
```

---

### 5. Call Repository

* Pass structured data for DB insert

---

## 🔹 Repository Responsibilities

* Insert policy into DB
* Return created record
* NO business logic

---

## 🔹 Validation Layer (Recommended)

Use:

* Joi

Validate request BEFORE hitting service

---

# ✅ ACCEPTANCE CRITERIA (STRICT)

---

## 🔹 Access Control

* [ ] Only agent can access API
* [ ] Other roles → 403 Forbidden

---

## 🔹 Functional Behavior

* [ ] Policy is created successfully
* [ ] Policy is linked to correct customer (`user_id`)
* [ ] Unique policy number is generated

---

## 🔹 Default Values

* [ ] `status` is set to `"pending"` automatically

---

## 🔹 Validation Rules

* [ ] Invalid customerId → rejected
* [ ] Non-customer user → rejected
* [ ] Negative or zero premium → rejected
* [ ] Invalid frequency → rejected
* [ ] Invalid date range → rejected

---

## 🔹 Data Integrity

* [ ] Policy is NOT created if any validation fails
* [ ] No partial inserts

---

## 🔹 Response Structure

### ✅ Success (201)

```json
{
  "success": true,
  "data": {
    "id": 1,
    "policy_number": "POL-XXXX",
    "user_id": 5,
    "premium_amount": 15000,
    "frequency": "monthly",
    "status": "pending",
    "start_date": "2026-04-10",
    "maturity_date": "2036-04-10"
  }
}
```

---

### ❌ Failure

```json
{
  "success": false,
  "message": "Error description"
}
```

---

## 🔹 Error Handling

* [ ] Customer not found → error
* [ ] Invalid input → error
* [ ] Unauthorized → 401
* [ ] Forbidden → 403

---

# 🧪 TEST SCENARIOS

---

## ✅ Valid Case

* Agent creates policy → success

---

## ❌ Invalid Role

* Customer tries to create → 403

---

## ❌ Invalid Customer

* customerId does not exist → error

---

## ❌ Invalid Dates

* startDate ≥ maturityDate → error

---

## ❌ Invalid Premium

* premiumAmount ≤ 0 → error

---

# 🧠 INTERVIEW ANGLE

You should be able to explain:

> “Policy creation is restricted to agents, validated in the service layer, and stored with a default lifecycle state while ensuring data integrity and correct user association.”

---

# 🚀 NEXT STEP

Implement based on this.

---

# 💬 When Done

Say:

👉 **“Create policy API done”**

I’ll review it like a real interviewer 👍

Good — this is exactly how you should think 👏 (design > code)

---

# 🧠 🎯 Goal

👉 Generate a **unique, readable, and collision-safe** policy number

---

# 💡 THINK LIKE INDUSTRY

A policy number should:

* Be **unique**
* Be **human-readable**
* Not expose internal DB IDs directly
* Be **safe under concurrency**

---

# 🔑 HINTS (NO CODE)

---

## 🔹 1. Combine Multiple Elements

Don’t rely on just one thing.

👉 Think:

```text
PREFIX + TIME COMPONENT + RANDOM / SEQUENCE
```

Example idea (concept only):

```text
POL + timestamp + random digits
```

---

## 🔹 2. Time Component is Your Friend

Use something like:

* Current timestamp
* Or shorter version (last digits)

👉 Why:

* Naturally unique across requests
* Helps ordering

---

## 🔹 3. Add Randomness or Sequence

Because:

👉 Two requests can happen at same millisecond

So add:

* Random number OR
* Incrementing sequence

---

## 🔹 4. Keep It Short & Clean

Avoid:

```text
POL-2026-04-10T10:30:22.123Z ❌
```

Prefer:

```text
POL-83920123-4821 ✅
```

---

## 🔹 5. DB is Final Safety Net

👉 Even if your logic is good:

* Keep **UNIQUE constraint** on `policy_number`

👉 If collision happens:

* Retry once

---

## 🔹 6. Bonus (Interview-Level Thinking)

You can mention:

* UUID (but not user-friendly)
* Sequence-based numbers (banking style)

---

# 🧠 HOW TO THINK (IMPORTANT)

Ask yourself:

👉 “If 1000 requests come at same time, will this still be unique?”

---

# 🔥 SIMPLE STRATEGY

👉 Combine:

```text
POL + (timestamp part) + (random 3–4 digits)
```

---

# 🧠 INTERVIEW ANSWER

If asked:

> “How do you generate unique IDs?”

Say:

> “I combine a time-based component with a random or sequence value and enforce uniqueness at the database level to handle collisions safely.”

---

# 🚀 NEXT

Implement it your way.

When done:

👉 “Create policy API done”

I’ll review 👍
