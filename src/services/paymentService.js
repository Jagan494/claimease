import { getPolicyById } from "../repositories/policyRepository.js"
import {insertPaymentHistory} from "../repositories/paymentRepository.js"
import { sendPaymentRequest } from '../queue/producer.js';

const handleResponse = (res, data, status, message = "Success") => {
    res.status(status).json({
        status,
        message,
        data,
    });
};

const PAYMENT_STATUS = {
  PENDING: 'pending',
  SUCCESS: 'success',
  FAILED: 'failed'
}





export const paymentService = async (req) => {
    try {
        const { policyId, amount } = req.body;

        if (!policyId) {
            throw new Error("Policy id is required");
        }

        if (!amount || amount < 1) {
            throw new Error("Amount must be greater than zero");
        }

        const policy = await getPolicyById(policyId);

        if (!policy) {
            throw new Error("Policy not found");
        }

        if (policy.user_id !== req.user.id) {
            throw new Error("Unauthorized access to policy");
        }

        if (Number(policy.premium_amount) !== Number(amount)) {
            throw new Error("Incorrect premium amount");
        }

        if (policy.status !== "active") {
            throw new Error("Payment allowed only for active policies");
        }

        // const paymentResponse = await processPayment()
        
        
        const payment = await insertPaymentHistory(policyId, amount, PAYMENT_STATUS.PENDING);
        sendPaymentRequest(policyId,amount,payment.id)
        return {
            message: 'Payment is being processed',
            data: {
              paymentId: payment.id,
              status: payment.status
            }
        };
        
    } catch (error) {
        console.log("Payment Service Error:", error.message);
        throw error;
    }
}


