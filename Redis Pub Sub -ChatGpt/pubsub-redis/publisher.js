import Redis from 'ioredis';


    
    const publisher = new Redis()


setInterval(()=>{
const message = 'Message at ' + new Date().toISOString();
publisher.publish('chatroom', message)
console.log('Published:', message);

},3000) // Publish every 3 seconds