/* 🔹 1. Connect to RabbitMQ
// 🔹 2. Listen to queue
// 🔹 3. When message arrives:
// Extract data
// Call payment logic
// Apply retry logic
// Update DB
*/
import { connectRabbitMq, QUEUE_NAME} from "../queue/connectionRabbitMQ.js"
import { updatePaymentHistory } from "../repositories/paymentRepository.js"


const simulatePayment = async () => {
  const outcomes = ['success', 'failed', 'pending'];
  // Randomly pick one of the three
  const result = outcomes[Math.floor(Math.random() * outcomes.length)];
  
  if (result === 'success') return { status: PAYMENT_STATUS.SUCCESS };
  throw new Error('Payment Failed');

};

const PAYMENT_STATUS = {
  PENDING: 'pending',
  SUCCESS: 'success',
  FAILED: 'failed'
}

const processPayment = async (maxAttempts = 3) => {
  let attempts = 0;

  while (attempts < maxAttempts) {
    attempts++;
    try {
      console.log(`Attempt ${attempts}: Processing...`);
       const response = await simulatePayment();
      
      console.log("Result: Success!");
      return response;

    } catch (error) {
      console.log(`Result: ${error.message}`);
      if (attempts >= maxAttempts) {
        console.log("Max retries reached. Final status: Failed.");
        return { status: PAYMENT_STATUS.FAILED , message: 'All attempts failed' };
      }
    }
  }
};

const channel = await connectRabbitMq()

channel.consume(QUEUE_NAME, async (msg) => {
    if(msg != null){
        const paymentData = JSON.parse(msg.content.toString());
        console.log(paymentData);
        try{
            const paymentResponse = await processPayment();
            if(paymentResponse.status == PAYMENT_STATUS.SUCCESS){
                await updatePaymentHistory(paymentData.paymentId, paymentResponse.status)
            }
            if(paymentResponse.status == PAYMENT_STATUS.FAILED){
                throw new Error("Payment failed")
            }
            channel.ack(msg);
        }catch(error){
            console.error("payment failed",error.message)
            await updatePaymentHistory(paymentData.paymentId, 'failed')
            channel.nack(msg, false, false);
        }
        
    }
},{ noAck: false })





