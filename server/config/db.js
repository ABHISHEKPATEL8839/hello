import mongoose from "mongoose";
import { db_url } from "./conn";
mongoose.connect(db_url)
.then(()=>{
    console.log("db connted")
})
.catch((err)=>{
    console.log("db not connted",err)
})
export default mongoose