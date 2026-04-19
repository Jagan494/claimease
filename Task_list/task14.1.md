Got it — let’s make **Task 14.1 (Policy Documents)** crystal clear. I’ll outline exactly **what comes from the client request**, then break the backend workflow into **steps → substeps** so you have a complete picture before coding.

---

## 📥 What to Expect in Client Request
From the frontend (or Postman), the backend will receive a **multipart/form-data** request with:
- **File field**: `claimPdf` → the uploaded PDF file.  
- **Text field**: `user` → the user identifier (e.g., `jagan`).  
- **Path parameter**: `policyId` → the policy this document belongs to (e.g., `/policy/123/upload-claim`).  
- **JWT token** (in headers) → to enforce RBAC (customer/agent/admin roles).  

---

## 🛠️ Step‑by‑Step Instructions

### **Step 1: Parse Incoming Request**
- Substep: Accept `multipart/form-data` in Express using `multer` or similar.  
- Substep: Extract file (`claimPdf`) and text fields (`user`).  
- Substep: Read `policyId` from URL path.  
- Substep: Verify JWT token for role (customer/agent/admin).  

---

### **Step 2: Generate S3 Key (Simulated)**
- Substep: Create unique key format: `{policyId}/{uuid}_{originalFilename}`.  
- Substep: Use `uuid` library to ensure uniqueness.  
- Substep: Store this key string (no real AWS needed).  

---

### **Step 3: Save Metadata in Postgres**
- Substep: Insert into `claim_documents` table:  
  - `policy_id`, `user_id`, `filename`, `s3_key`, `size`, `mime_type`, `uploaded_by`, `upload_date`.  
- Substep: Ensure transaction safety (rollback if insert fails).  

---

### **Step 4: Respond to Client**
- Substep: Return JSON response with metadata + fake pre‑signed URL.  
- Substep: Example:  
  ```json
  {
    "docId": 42,
    "s3Key": "123/fakeuuid_Jagannath_Panigrahy_Resume.pdf",
    "url": "https://fake-s3.local/123/fakeuuid_Jagannath_Panigrahy_Resume.pdf?signature=fake123&expires=600"
  }
  ```

---

### **Step 5: Retrieval Endpoint**
- Substep: Implement `GET /policy/:id/documents/:docId`.  
- Substep: Query DB for metadata by `docId`.  
- Substep: Return fake pre‑signed URL + metadata.  
- Substep: Enforce RBAC (agent/admin only).  

---

### **Step 6: Auditing**
- Substep: Log every upload event (who, when, which file).  
- Substep: Log every retrieval event.  
- Substep: Store logs in DB or console for now.  

---

## ✅ Outcome
With these steps, you’ll have:
- Clear client request structure.  
- Backend workflow broken into **parse → generate key → save metadata → respond → retrieve → audit**.  
- A simulation that mirrors AWS S3 integration but without needing an account.  

---

👉 Do you want me to now expand **Step 3 (Save Metadata in Postgres)** into the exact SQL queries (`INSERT` + `SELECT`) you’ll use, so you can plug them straight into your backend?