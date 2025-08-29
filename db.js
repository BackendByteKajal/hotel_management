const mongoose=require('mongoose');


//Define mongoDb connection url
const mongoDbUrl =`mongodb://127.0.0.1:27017/hotels`

//Set Up MongoDb connection Url
mongoose.connect(mongoDbUrl).then(console.log("mongodb server connected.............")).catch((err)=>{
    console.log(err)
});

//mongodb maintain default mongoDb object for mongodb connection

const db =mongoose.connection;

//Define eventListner for mongoDb Conncetion

db.on('connected',()=>
{
    console.log("mongodb server connected...")
})

db.on('disconnected',()=>
{
    console.log("mongodb server disconnected...")
})

db.on('error',(err)=>
{
    console.error("error in mongodb connection....");
})

module.exports=db;