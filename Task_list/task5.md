Perfect — now you’re entering real domain + system design level 🔥
👉 This is what separates average projects from GCC/product-level backend systems

🔐 TASK 5: Role-Based Access Control (RBAC)
🧠 🧾 Business Need

In an insurance system (like Lincoln Financial Group):

Different users have different responsibilities:

Role	Responsibility
Agent	Creates policies
Customer	Views own policies
Admin	Approves/rejects policies

👉 Without RBAC:

Any user can access any API ❌
Security breach ❌
No business control ❌
🎯 Goal of Task 5

Implement role-based access control so that:

APIs are restricted based on user role
Middleware enforces permissions
System behaves like real insurance backend
🧩 WHAT YOU WILL BUILD
Client → JWT → Auth Middleware → Role Middleware → Controller
🧱 STEP-BY-STEP IMPLEMENTATION
🔹 Step 1: Ensure Role in JWT

You already have:

{
  "userId": 1,
  "role": "agent"
}

👉 Good — REQUIRED for RBAC

🔹 Step 2: Create Role Middleware

📁 /middlewares/roleMiddleware.js

🎯 Responsibility:
Check user role
Allow / deny access
🧠 Concept:
authorizeRoles("admin", "agent")

👉 Only these roles can access API

🔹 Step 3: Middleware Logic
Flow:
Read req.user.role
Check if allowed
If not → reject
🔹 Step 4: Apply Middleware to Routes

Example:

POST /policies → only agent
GET /policies → customer
PUT /policies/:id/approve → admin
🔹 Step 5: Combine Middlewares
authMiddleware → roleMiddleware → controller
✅ ACCEPTANCE CRITERIA (STRICT)
🔹 JWT Payload
 Token contains role
 Role correctly passed from login
🔹 Role Middleware
 Middleware checks req.user.role
 Accepts allowed roles as input
 Rejects unauthorized roles
🔹 Protected Routes
Example:
Agent-only API
 Only agent can create policy
 Other roles get 403
Admin-only API
 Only admin can approve policy
Customer API
 Customer can view own policies
🔹 Error Handling
 Unauthorized access returns:
{
  "success": false,
  "message": "Forbidden"
}
🔹 Middleware Order
 authMiddleware runs FIRST
 roleMiddleware runs SECOND
🔹 Clean Architecture
 No role logic inside controller
 No role logic inside service
 Everything handled via middleware
🧠 TECHNICAL THINKING
🔸 Why Middleware for RBAC?

👉 Reusable
👉 Clean
👉 Centralized

🔸 Why Role in Token?

👉 No DB call needed
👉 Fast authorization

🔸 Why Not Check Role in Service?

👉 Breaks separation
👉 Hard to maintain

🧪 SELF TEST

Test using Postman:

Test 1:
Login as agent
Try admin API → ❌ should fail
Test 2:
Login as admin
Access admin API → ✅ success
Test 3:
No token → ❌ fail
🚨 COMMON MISTAKES
❌ Checking role in controller
❌ Hardcoding role logic
❌ Forgetting middleware order
❌ Not returning proper status (403)
🧠 INTERVIEW ANSWER

If asked:

“How do you implement authorization?”

Say:

“I implemented role-based access control using middleware. After JWT authentication, a role middleware checks the user’s role from the token and allows or denies access to specific routes.”

🔥 WHAT THIS ADDS TO YOUR PROFILE

Before:
👉 Basic backend dev

Now:
👉 Backend engineer with:

Auth
Security
Authorization
Domain logic
🚀 NEXT STEP

Start with:

👉 Step 2: Create roleMiddleware

Don’t write everything at once.

💬 When Done

Say:

👉 “Role middleware created”

I’ll review it before you apply it to routes 👍