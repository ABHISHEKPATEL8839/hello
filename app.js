import express from 'express';
import router from './routes/allroutes.js';
import { port } from './config/conn.js';
import cors  from 'cors';
let app=express();

app.use(express.json())
app.use(express.urlencoded({success:true}))
app.use(router)
app.use(cors)
app.listen("port",()=>{
    console.log("server running port",port)
})
    