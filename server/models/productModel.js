import mongoose from "mongoose";


const productSchema=new mongoose.Schema({
    name:{type:String,required:true, trim:true},
    image:{type:String, required:false, trim:true},
    description:{type:String, required:true, trim:true},
    dateCreated:{type:Date,required:true},
    warranty:{type:Number,required:true},
    price:{type:Number,required:true},
    isAvailable:{type:Boolean,required:true,default:true}
});


const Product=mongoose.model("Product",productSchema);
export default Product;