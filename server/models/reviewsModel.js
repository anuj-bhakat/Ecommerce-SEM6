import mongoose from "mongoose";

const reviewSchema = new mongoose.Schema({
    rating:{
        type:Number,
        min:0,
        max:5

    },
    comment:{
        type:String,
        trim:true
    },
    dateCreated:{
        type:Date,
        default:Date.now
    }
})
let Review = mongoose.model('Review' , reviewSchema, "Reviews");

export default Review;