import express from 'express'
import city from './routes/AllRoute.js'
import { port } from './config/conn.js'
let app=express()
app.use(cros)
app.use(express.urlencoded({extended:true}))
app.use(express.json())
city.use(city)
app.listen(port,()=>{
    console.log("server running to port-----------",port)
})