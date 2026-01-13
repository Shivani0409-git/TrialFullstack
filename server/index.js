//crete server app
const express = require('express');
const connectDB = require('./db.js');
const itemModel = require('./models/Item.js');
const cors = require('cors');

const app = express();

//call connect db method
connectDB();

//now fetch data from modelS
app.use(express.json())// it  build-in middlewere which pare only json
app.use(cors()) //to access our app through react

app.get('/',async (req,res)=>{
    const response = await itemModel.find()
    return res.json({items:response});
})

app.listen(3000, ()=>{
    console.log("app is running");
})