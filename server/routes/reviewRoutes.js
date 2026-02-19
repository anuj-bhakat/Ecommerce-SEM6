import express from "express";
import Product from "../models/productModel.js";
import Review from "../models/reviewsModel.js";
import { validateReview } from "../middlewares/validate.js";

const router=express.Router();


router.post("/product/:id",validateReview, async (req, res)=>{
    const {id}=req.params;
    const {rating, comment}=req.body;
    const review = await Review.create({rating,comment});

    await Product.findByIdAndUpdate(id,{$push:{reviews:review._id}},{runValidators:false});

    req.flash("success","Review added successfully");
    res.redirect(`/products/${id}`);
})


export default router;