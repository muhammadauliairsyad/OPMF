const amqp = require('amqplib');

class ProducerService {
  static async sendMessage(queue, message, server) {
    const connection = await amqp.connect(server);
    const channel = await connection.createChannel();
    await channel.assertQueue(queue, { durable: true });
    await channel.sendToQueue(queue, Buffer.from(message));
    setTimeout(() => {
      connection.close();
    }, 1000);
  }
}

module.exports = ProducerService;
