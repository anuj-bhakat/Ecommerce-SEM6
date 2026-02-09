import express from "express";
import { addProductController,editProductController,getAllProducts, updateProductController } from "../controllers/productController.js";
import Product from "../models/productModel.js";

const router=express.Router();

router.get("/all-products",getAllProducts);

router.post("/add", addProductController);

router.get("/new",(req, res)=>{
    res.render("products/new");
})


router.get("/:id", async(req,res)=>{
    let {id}=req.params;
    let product=await Product.findById(id);
    res.render('products/show',{product});
})

router.get("/edit/:id",editProductController);

router.patch("/edit/:id",updateProductController);

export default router;