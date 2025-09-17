import Redis from 'ioredis';

const subscriber = new Redis();

subscriber.subscribe('chatroom');

// when message is recived

subscriber.on('message', (channel, message) => {
  console.log(`Received message from ${channel}: ${message}`);
});
