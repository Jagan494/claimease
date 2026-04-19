Perfect — now we move to the **most important phase of your backend** 🔥
👉 This is where your project becomes **real-world + interview strong**

---

# 🔐 TASK 4: Authentication + Validation

---

## 🧠 🧾 Business Need

In an insurance system (like Lincoln Financial Group):

* Only **authorized users** can access data
* Sensitive operations (policy, payments) must be **protected**
* Different users have **different permissions**

👉 Without auth:

* Anyone can access APIs ❌
* No security ❌
* No role control ❌

---

## 🎯 Goal of Task 4

Build a **complete authentication system**:

* Signup (register user securely)
* Login (generate token)
* Protect APIs using token
* Add request validation

---

# 🧩 WHAT YOU WILL BUILD

```text
Client → Auth API → Validate → Service → DB → JWT → Protected Routes
```

---

# 🧱 STEP-BY-STEP IMPLEMENTATION

---

## 🔹 Step 1: Password Hashing

Use:

* bcrypt

### What to do:

* Hash password before saving user

---

## 🔹 Step 2: Signup API Update

Modify existing **create user flow**

### Add:

* Hash password
* Store hashed password (NOT plain)

---

## 🔹 Step 3: Login API

Create:

```text
POST /auth/login
```

### Flow:

1. Find user by email
2. Compare password
3. Generate token

---

## 🔹 Step 4: JWT Token

Use:

* jsonwebtoken

### Generate:

* Access token

Payload example:

```json
{
  "userId": 1,
  "role": "customer"
}
```

---

## 🔹 Step 5: Auth Middleware

Create middleware:

```text
/authMiddleware.js
```

### Responsibilities:

* Read token from header
* Verify token
* Attach user to request

---

## 🔹 Step 6: Protect Routes

Example:

```text
GET /users/:id → protected
```

---

## 🔹 Step 7: Request Validation

Use:

* Joi

### Validate:

* Signup request
* Login request

---

# ✅ ACCEPTANCE CRITERIA (STRICT)

---

## 🔹 Signup API

* [ ] Password is hashed before saving
* [ ] Plain password NOT stored
* [ ] User successfully created

---

## 🔹 Login API

* [ ] User fetched by email
* [ ] Password compared using bcrypt
* [ ] Invalid password → error
* [ ] Valid login → returns JWT

---

## 🔹 JWT Token

* [ ] Token contains:

  * userId
  * role

* [ ] Token has expiry (e.g., 1h)

---

## 🔹 Auth Middleware

* [ ] Reads token from header:

```text
Authorization: Bearer <token>
```

* [ ] Verifies token
* [ ] Attaches user to `req.user`
* [ ] Invalid token → error

---

## 🔹 Protected Routes

* [ ] Route cannot be accessed without token
* [ ] Valid token → access allowed

---

## 🔹 Validation (Joi)

* [ ] Signup request validated
* [ ] Login request validated
* [ ] Invalid input → error

---

## 🔹 Security

* [ ] Password never returned in response
* [ ] Token not exposed unnecessarily

---

# 🧠 TECHNICAL THINKINGP

---

## 🔸 Why Hash Password?

👉 Never store plain passwords
👉 Security best practice

---

## 🔸 Why JWT?

👉 Stateless authentication
👉 Scalable

---

## 🔸 Why Middleware?

👉 Reusable auth logic
👉 Clean architecture

---

## 🔸 Why Joi?

👉 Validate BEFORE hitting DB

---

# 🧪 SELF TEST

* Can you signup user?
* Can you login and get token?
* Can you access protected route?
* Does invalid token fail?

---

# 🚨 COMMON MISTAKES

* ❌ Storing plain password
* ❌ Not handling invalid token
* ❌ Writing auth logic in controller
* ❌ No validation

---

# 🧠 INTERVIEW ONE-LINER

> “I implemented JWT-based authentication with bcrypt password hashing, added middleware for route protection, and used Joi for request validation.”

---

# 🚀 STRATEGY FOR YOU

Don’t try everything at once.

### Order:

1. Hash password
2. Login API
3. JWT
4. Middleware
5. Validation

---

# 💬 Next Step

Start with:

👉 **Step 1 + Step 2 (hash password + signup update)**

Then come back and say:
👉 **“Step 2 done”**

I’ll review before you move to login 👍
