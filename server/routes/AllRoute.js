import express from 'express'
import app from './CityRoute.js'
let app=express.Router()
app.use("/api/v1/city",city)
export default app