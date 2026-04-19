import { connectRabbitMq  } from "../queue/connectionRabbitMQ.js";
const DLQ_NAME = 'paymentDLQ';

const startDLQConsumer = async ()=>{
    const channel =  await connectRabbitMq()
    
    channel.consume(DLQ_NAME, (msg) => {
    if (msg) {
      console.log("DLQ message:", msg.content.toString());
      // Optionally reprocess or alert
      channel.ack(msg);
    }
  }, { noAck: false });
}

startDLQConsumer()
