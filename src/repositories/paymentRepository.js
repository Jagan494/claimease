import pool from "../config/db.js";



export const insertPaymentHistory = async (policyId, amount, status) => {
    try {
        console.log("Insert Payment History")
        const insertQry = `INSERT INTO public.payments(
         policy_id, amount, status, created_at, updated_at)
        VALUES ($1, $2, $3, NOW(),NOW()) RETURNING *;
        `
        const values = [policyId, amount, status]
        const result = await pool.query(insertQry, values)
        console.log("result",result.rows)
        return result.rows[0]
    } catch (error) {
        console.log(error.message)
        throw new Error(error)
    }
}

export const updatePaymentHistory = async (paymentId, status) => {
    try {
        console.log("Update Payment History")
        const updateQry = `UPDATE public.payments
        SET status=$1 , created_at = CURRENT_TIMESTAMP, updated_at = CURRENT_TIMESTAMP
        WHERE id = $2 RETURNING *;
        `
        console.log("status,paymentID",status, paymentId)
        const values = [status, paymentId]
        const result = await pool.query(updateQry, values)
        console.log("result",result.rows)
        return result.rows[0]
    } catch (error) {
        console.log(error.message)
        throw new Error('Error in updatepayment history', error)
    }
}