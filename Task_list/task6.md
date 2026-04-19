Perfect — this is the **most important domain task** in your project 🔥
👉 This is where you move from “backend dev” → **“domain-aware engineer”**

I’ll break this down like a **real Jira story + implementation guide**

---

# 🧾 TASK 6: Policy Lifecycle Management

---

## 🧠 🧾 Business Need (REAL INSURANCE)

In companies like Lincoln Financial Group:

A policy is NOT just created — it evolves:

```text
pending → active → lapsed → matured
```

👉 Each state represents a **business event**

---

## 🎯 Goal

Implement **controlled policy state transitions**

👉 Not just update DB
👉 Enforce **business rules**

---

# 🧠 🔥 CORE CONCEPT (VERY IMPORTANT)

👉 You are NOT building:

```text
UPDATE policies SET status = 'anything'
```

👉 You ARE building:

```text
Validate transition → Then update
```

---

# 🔁 VALID STATE TRANSITIONS

You MUST enforce this:

| Current | Allowed Next    |
| ------- | --------------- |
| pending | active          |
| active  | lapsed, matured |
| lapsed  | active          |
| matured | ❌ no change     |

---

# 🧩 ARCHITECTURE FLOW

```text
Route → Controller → Service (VALIDATION) → Repository → DB
```

👉 **Validation MUST be in service layer**

---

# 🧱 STEP-BY-STEP IMPLEMENTATION

---

## 🔹 STEP 1: Create Service Function

📁 `policyService.js`

### Function:

```js
updatePolicyStatus(policyId, newStatus)
```

---

## 🔹 STEP 2: Fetch Current Policy

👉 Call repository:

```js
const policy = await policyRepository.getPolicyById(policyId);
```

---

## 🔹 STEP 3: Validate Policy Exists

```js
if (!policy) {
  throw new Error("Policy not found");
}
```

---

## 🔹 STEP 4: Define Allowed Transitions (IMPORTANT)

```js
const allowedTransitions = {
  pending: ["active"],
  active: ["lapsed", "matured"],
  lapsed: ["active"],
  matured: []
};
```

---

## 🔹 STEP 5: Validate Transition

```js
const currentStatus = policy.status;

if (!allowedTransitions[currentStatus].includes(newStatus)) {
  throw new Error(`Invalid transition from ${currentStatus} to ${newStatus}`);
}
```

---

## 🔹 STEP 6: Call Repository to Update

```js
return await policyRepository.updatePolicyStatus(policyId, newStatus);
```

---

## 🔹 STEP 7: Repository Layer

📁 `policyRepository.js`

```js
async function updatePolicyStatus(id, status) {
  const query = `
    UPDATE policies
    SET status = $1, updated_at = CURRENT_TIMESTAMP
    WHERE id = $2
    RETURNING *;
  `;
  const result = await pool.query(query, [status, id]);
  return result.rows[0];
}
```

---

## 🔹 STEP 8: Controller

📁 `policyController.js`

```js
async function updatePolicyStatus(req, res) {
  const { id } = req.params;
  const { status } = req.body;

  const result = await policyService.updatePolicyStatus(id, status);

  res.json({
    success: true,
    data: result
  });
}
```

---

## 🔹 STEP 9: Route + RBAC

```js
router.put(
  "/policies/:id/status",
  authMiddleware,
  authorizeRoles("admin"),
  policyController.updatePolicyStatus
);
```

---

# ✅ ACCEPTANCE CRITERIA (STRICT)

---

## 🔹 Functional

* [ ] Policy status updates correctly
* [ ] DB reflects updated status

---

## 🔹 Business Rules

* [ ] Invalid transitions are rejected
* [ ] Matured policy cannot change
* [ ] Cannot skip states

---

## 🔹 Error Handling

* [ ] Policy not found → error
* [ ] Invalid transition → error

---

## 🔹 RBAC

* [ ] Only admin can update

---

## 🔹 Response

```json
{
  "success": true,
  "data": { ...updatedPolicy }
}
```

---

# 🧪 TEST CASES (IMPORTANT)

---

## ✅ VALID CASE

```text
pending → active
```

---

## ❌ INVALID CASE

```text
pending → matured
```

---

## ❌ INVALID CASE

```text
matured → active
```

---

## ❌ INVALID CASE

```text
invalid status value
```

---

# 🧠 TECHNICAL THINKING (INTERVIEW GOLD)

---

## 🔸 Why Service Layer?

👉 Business logic belongs here
👉 Keeps controller clean

---

## 🔸 Why Transition Map?

👉 Easy to maintain
👉 Scalable

---

## 🔸 Why Not Direct DB Update?

👉 Violates business rules
👉 Dangerous in real systems

---

# 🔥 WHAT MAKES THIS POWERFUL

You now have:

* Auth ✅
* RBAC ✅
* Domain logic ✅
* State machine thinking ✅

👉 This is **real backend engineering**

---

# 🧠 INTERVIEW ANSWER

If asked:

**“How did you handle policy lifecycle?”**

Say:

> “I implemented controlled state transitions in the service layer using a transition map to ensure only valid lifecycle changes are allowed, preventing invalid updates at the database level.”

---

# 🚀 NEXT STEP

Start implementing:

👉 **Service layer logic first**

---

# 💬 When Done

Say:

👉 **“Lifecycle logic implemented”**

I’ll review like a real interviewer 👍
