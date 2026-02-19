import mongoose from "mongoose";
import Review from "./reviewsModel.js";


const productSchema=new mongoose.Schema({
    name:{type:String,required:true, trim:true},
    image:{type:String, required:false, trim:true},
    description:{type:String, required:true, trim:true},
    dateCreated:{type:Date,default:Date.now},
    warranty:{type:Number,required:true},
    price:{type:Number,required:true},
    reviews:[
    {
        type:mongoose.Schema.Types.ObjectId,
        ref:'Review'
    }],
    isAvailable:{type:Boolean,required:true,default:true}
});


productSchema.post('findOneAndDelete',async function (deletedProduct){
    if(deletedProduct && deletedProduct.reviews && deletedProduct.reviews.length>0){
        await Review.deleteMany({
            _id:{$in:deletedProduct.reviews},
        });
    }
});


const Product=mongoose.model("Product",productSchema);
export default Product;