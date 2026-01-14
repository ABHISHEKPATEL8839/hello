import express from 'express'
import all from '../controller/CityController.js'
let city=express.Router()
city.use("/",all)
export default city