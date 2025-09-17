import express from 'express';
import axios from 'axios';
import  { Redis } from 'ioredis';



const redis = new Redis({host:"localhost" , port : 6379})

const app = express();

const PORT = process.env.PORT ?? 8000;

app.use(async (req,res,next)=>{
  
  
  const key = 'rate-limit'
  
  
  const value = await redis.get(key) 
  
  if(value===null){
    await redis.set(key,0)
  await redis.expire(key,60)
  }
  
  
  if(value && value>=10){
    return res.status(429).json({
      message : "Too many requests , Wait for 1 min before trying again "
    })
  }
  
  await redis.incr(key)
   
  next()
  
  
})

// const cacheStore = {};

app.get('/', (req, res) => {
  return res.json({ status: 'Success' });
});

app.get('/books/total', async (req, res) => {
  //! Check the cache
//   if ('totalPageCount' in cacheStore) {
    
//     console.log('Cache hit');
//     return res.json({ totalPageCount: Number(cacheStore.totalPageCount) });
//   }

const cachedValue = await redis.get("totalPageValue")
if (cachedValue) {
    console.log('Cache hit');

    return res.json({ totalPageCount: Number(cachedValue) });
  }

  const response = await axios.get(
    'https://api.freeapi.app/api/v1/public/books'
  );
//   console.log(response);
  const totalPageCount = response?.data?.data?.data?.reduce(
    (acc, curr) =>
      curr.volumeInfo.pageCount ? curr.volumeInfo.pageCount + acc : 0,
    0
  );
  //    console.log(total);

  //! Set the cache

//   cacheStore['totalPageCount'] = totalPageCount;
await redis.set("totalPageValue",totalPageCount)
console.log('Cache miss');
return res.json(totalPageCount);
});

app.listen(PORT, () => {
  console.log(`Server is running at PORT ${PORT}`);
});
