
import mongoose from "../config/db.js";
let CitySchema=mongoose.Schema({
    id:String,
    name:String,
    state:String
},{collection:"copy"})
let CityModel=mongoose.Model("copy",CitySchema)
export default CityModel