Perfect — this is a **very important task** and also slightly tricky if not designed well.
I’ll break Task 8 into **clear, real-world thinking + execution steps (no code)**.

---

# 🧾 TASK 8: Policy Retrieval APIs (DETAILED)

---

## 🧠 🧾 Business Need (REAL SCENARIO)

In systems like Lincoln Financial Group:

Different users must see **different data views**:

---

### 👤 Customer

* Can ONLY see:

```text
Their own policies
```

---

### 🧑‍💼 Agent

* Can see:

```text
Policies of customers (broader visibility)
```

---

### 🧑‍💻 Admin

* Can see:

```text
All policies + apply filters
```

---

👉 This ensures:

* Data privacy
* Security
* Controlled access

---

# 🎯 Goal

Design APIs that:

* Return correct data based on role
* Support filtering
* Prevent unauthorized access

---

# 🧩 API DESIGN STRATEGY

---

## 🔹 Option 1 (BEST PRACTICE)

👉 Single API:

```text
GET /policies
```

---

👉 Behavior changes based on role:

| Role        | Behavior     |
| ----------- | ------------ |
| Customer    | Own policies |
| Agent/Admin | All policies |

---

👉 This is preferred because:

* Cleaner API design
* Easier to maintain
* Interview-friendly

---

# 🧠 FLOW (VERY IMPORTANT)

```text
Request → Auth → Role → Controller → Service → Repository → DB
```

---

# 🧱 IMPLEMENTATION THINKING

---

## 🔹 STEP 1: CONTROLLER

Controller should:

* Read:

  * `req.user` → role + userId
  * `req.query` → filters

* Call service

👉 No logic here

---

## 🔹 STEP 2: SERVICE (CORE LOGIC)

This is where your **real thinking happens**

---

### ✅ 1. Identify Role

```text
req.user.role
```

---

### ✅ 2. Apply Role-Based Condition

---

#### 👤 If CUSTOMER:

👉 MUST enforce:

```text
user_id = logged-in user
```

👉 Even if query tries to override → IGNORE

---

#### 🧑‍💼 If AGENT / ADMIN:

👉 No restriction on user_id

---

---

### ✅ 3. Apply Filters (IF PRESENT)

From:

```text
req.query
```

---

Supported filters:

* status
* frequency

---

👉 Example:

```text
status=active
frequency=monthly
```

---

👉 Combine filters:

```text
WHERE status = ? AND frequency = ?
```

---

---

### ✅ 4. Prepare Filter Object

👉 Pass to repository:

```text
{
  userId,
  role,
  status,
  frequency
}
```

---

---

## 🔹 STEP 3: REPOSITORY

---

### 🎯 Responsibility:

Build query **dynamically**

---

### 🔹 Cases:

---

#### 🟢 Case 1: Customer

```text
WHERE user_id = ?
```

---

#### 🟡 Case 2: Admin/Agent

```text
No user_id filter
```

---

---

### 🔹 Add Filters Dynamically

If:

* status exists → add condition
* frequency exists → add condition

---

👉 Final query becomes:

```text
WHERE user_id = ? AND status = ? AND frequency = ?
```

(only include conditions that exist)

---

---

## 🔹 STEP 4: RESPONSE

Controller returns:

```json
{
  "success": true,
  "data": [ ...policies ]
}
```

---

# ⚠️ IMPORTANT DESIGN RULES

---

## ❌ Don’t do this:

* Separate APIs for each role ❌
* Hardcoding queries ❌
* Filtering in controller ❌

---

## ✅ Do this:

* Role logic in service ✅
* Query building in repo ✅
* Single API design ✅

---

# ✅ ACCEPTANCE CRITERIA (DETAILED)

---

## 🔹 Role-Based Access

* [ ] Customer sees ONLY own policies
* [ ] Agent/Admin can see all policies

---

## 🔹 Data Security

* [ ] Customer cannot override user_id
* [ ] No data leakage

---

## 🔹 Filtering

* [ ] status filter works
* [ ] frequency filter works
* [ ] Multiple filters work together

---

## 🔹 Query Handling

* [ ] Filters optional
* [ ] No filter → return all (based on role)

---

## 🔹 Response

* [ ] Array of policies returned
* [ ] Correct structure

---

## 🔹 Error Handling

* [ ] Invalid query params handled
* [ ] Unauthorized → 401
* [ ] Forbidden → 403

---

# 🧪 TEST SCENARIOS

---

## ✅ Customer

* GET /policies
  👉 Only own data

---

## ❌ Customer tries filter user_id

👉 Should NOT work

---

## ✅ Admin

* GET /policies
  👉 All data

---

## ✅ Filtering

* /policies?status=active
* /policies?frequency=monthly

---

## ✅ Combined

* /policies?status=active&frequency=monthly

---

# 🧠 INTERVIEW VALUE

After this, you can say:

> “I implemented role-based data access with dynamic filtering using query parameters, ensuring secure and flexible retrieval of policies.”

---

# 🔥 WHAT YOU LEARN HERE

* Data-level authorization
* Query design
* Dynamic filtering
* Real-world API design

---

# 🚀 NEXT STEP

Start implementing:

👉 Controller → Service → Repository

---

# 💬 When Done

Say:

👉 **“Task 8 done”**

I’ll review and move you to:
🔥 **Task 9 (Payments + retry logic — very important)**
