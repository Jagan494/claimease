// Keep RabbitMQ connection here
// Connect to RabbitMQ
// Create channel
// Export connection/channel

import amqp from 'amqplib'
import dotenv from "dotenv";
dotenv.config();

const DLX_NAME = 'paymentDLX';
const DLQ_NAME = 'paymentDLQ';


const RABBITMQ_URL = process.env.RABBITMQ_URL || 'amqp://localhost';
export const QUEUE_NAME = process.env.RABBITMQ_QUEUE || 'defaultQueue';
let channel;
export const connectRabbitMq = async () => {
    console.log("***** connectRabbitMq")
    try {
        if (channel) return channel;
        const rabbitMqConnection = await amqp.connect(RABBITMQ_URL)
        console.log("connection established")

        channel = await rabbitMqConnection.createChannel()
        console.log("channel created")

        // 1. Assert Dead-Letter Exchange
        await channel.assertExchange(DLX_NAME, 'direct', { durable: true });

        // 2. Assert Dead-Letter Queue
        await channel.assertQueue(DLQ_NAME, { durable: true });

        // 3. Bind DLQ to DLX
        await channel.bindQueue(DLQ_NAME, DLX_NAME, 'failed');

        // 4. Assert Main Queue with DLX configured
        await channel.assertQueue(QUEUE_NAME, {
            durable: true,
            arguments: {
            'x-dead-letter-exchange': DLX_NAME,
            'x-dead-letter-routing-key': 'failed'
            }
        });

        console.log(`Queue asserted: ${QUEUE_NAME}`);
        return channel
        
    } catch (error) {
        console.log("error in connecting rabbitMq")
        throw new Error("error in connecting rabbitMq", error)
    }
}
