import CityModel from "../model/CityModel.js";
let all= async (req,res)=>{
    let data= await CityModel.find()
    res.send({success:true,data})
}
export default all