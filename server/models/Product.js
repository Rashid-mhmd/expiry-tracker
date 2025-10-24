import mongoose, { Schema } from "mongoose";

const productSchema = new Schema({
    user : { type:mongoose.Schema.Types.ObjectId , ref:'User' , required:true },
    name : { type:String , required:true },
    description : { type:String },
    expiryDate : { type:Date , required:true },
    notified : { type:Boolean , default:false },
    createdAt : { type:Date , default:Date.now }

})

export default mongoose.model('Product',productSchema)