//API --> Take data → send to queue

import { connectRabbitMq, QUEUE_NAME } from "./connectionRabbitMQ.js"

export const sendPaymentRequest = async (policyId, amount, paymentId) => {
    const message = {
        policyId,amount,paymentId
    }
    const channel = await connectRabbitMq()
    console.log(channel)
    channel.sendToQueue(QUEUE_NAME,Buffer.from(JSON.stringify(message)),{
        persistent: true 
    })
    console.log(`Payment request queued: ${JSON.stringify(message)}`)

}