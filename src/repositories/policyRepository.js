import pool from "../config/db.js"


export const addPoliciesRepo = async (policyData, policyNumber) => {
    console.log("*** Add policy Repo layer", policyData, policyNumber)
    try {
        const {
            customerId,
            premiumAmount,
            frequency,
            startDate,
            maturityDate
        } = policyData
        const policyNum = policyNumber
        const addPolicyQry = `
            INSERT INTO public.policies( user_id, policy_number, premium_amount, frequency, status, start_date, maturity_date, created_at, updated_at)
            VALUES ($1, $2, $3, $4, $5, $6, $7, NOW(), NOW()) RETURNING *;
        `
        const status = "pending"
        const values = [customerId,
            policyNum,
            premiumAmount,
            frequency,
            status,
            startDate,
            maturityDate]
        const result = await pool.query(addPolicyQry, values)
        console.log("result", result.rows[0])
        return result.rows[0]
    } catch (error) {
        console.log(error.message)
        throw new Error(error)
    }
}

export const getCustomerById = async (customerId) => {
    try {
        console.log("** Inside getCustomerById*")
        const sqlQry = "SELECT COUNT(*) FROM public.policies where user_id = $1"
        const result = await pool.query(sqlQry, [customerId])
        console.log("result", result.rows[0].count)
        return result.rows[0].count
    } catch (error) {
        console.log("error in getCustomerById", error.message)
        throw new Error(error)
    }
}

export const updatePolicyStatus = async (id, newStatus) => {
    console.log("*** update policy repo layer ")
    try {
        const sqlQry = `UPDATE policies
    SET status = $1, updated_at = CURRENT_TIMESTAMP
    WHERE id = $2
    RETURNING *`
        const result = await pool.query(sqlQry, [newStatus, id])
        return result.rows[0]
    } catch (error) {
        console.log(error.message)
        throw new Error(error)
    }
}


export const getPolicyById = async (id) => {
    console.log("*******Get policy by id*****")
    try {
        const getPolicyByIdQuery = `SELECT id, user_id, policy_number, premium_amount, frequency, status, start_date, maturity_date, created_at, updated_at
	               FROM public.policies where id = $1`

        const result = await pool.query(getPolicyByIdQuery, [id])
        console.log("result from policy table", result.rows[0])
        return result.rows[0]
    } catch (error) {
        console.log(error.message)
        throw new Error(error)
    }
}

export const getPolicyByCustId = async (id) => {
    console.log("*******Get policy by id*****")
    try {
        const getPolicyByIdQuery = `SELECT id, user_id, policy_number, premium_amount, frequency, status, start_date, maturity_date, created_at, updated_at
	               FROM public.policies where user_id = $1`

        const result = await pool.query(getPolicyByIdQuery, [id])
        console.log("result from policy table", result.rows)
        return result.rows[0]
    } catch (error) {
        console.log(error.message)
        throw new Error(error)
    }
}

export const getAllPolicies = async (status, frequency) => {
    console.log("*******getAllPolicies repo*****")
    try {
        let getPolicyQuery = `SELECT id, user_id, policy_number, premium_amount, frequency, status, start_date, maturity_date, created_at, updated_at 
                       FROM public.policies`;

        const filters = [];
        const values = [];

        if (status) {
            values.push(status);
            filters.push(`status = $${values.length}`);
        }

        if (frequency) {
            values.push(frequency);
            filters.push(`frequency = $${values.length}`);
        }

        // Only add WHERE if there are actually filters
        if (filters.length > 0) {
            getPolicyQuery += " WHERE " + filters.join(" AND ");
        }

        console.log("getPolicyQuery", getPolicyQuery)
        console.log("values", values)
        const result = await pool.query(getPolicyQuery, values)
        console.log("result from policy table", result.rows)
        return result.rows
    } catch (error) {
        console.log(error.message)
        throw new Error(error)
    }
}

export const uploadClaimRepo = async (policyId, s3Key,file, user) => {
    try {
        console.log(policyId, s3Key, user, file)
        const uploadMetadataQry = `INSERT INTO public.claim_documents(
                    policy_id, user_id, filename, s3_key, size, mime_type, upload_date, uploaded_by)
                    VALUES ($1, $2, $3, $4, $5, $6, NOW() , $7) RETURNING id, policy_id, filename, s3_key, upload_date;`
        const values = [policyId,
            user.id,
            file.originalname,
            s3Key,
            file.size,
            file.mimetype,
            user.name]

        const { rows } = await pool.query(uploadMetadataQry, values);

        // simulate pre-signed URL
        const fakeUrl = `https://fake-s3.local/${s3Key}?signature=fake123&expires=600`;

        return {
            docId: rows[0].id,
            s3Key,
            url: fakeUrl,
            filename: file.originalname,
            policyId
        };
    } catch (error) {
        console.log("error in uploadClaimRepo", error)
        throw new Error(error)
    }
}