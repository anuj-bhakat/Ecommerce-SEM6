import express from "express";
import { addProductController,deleteProduct,editProductController,getAllProducts, updateProductController } from "../controllers/productController.js";
import Product from "../models/productModel.js";
import { validateProduct } from "../middlewares/validate.js";

const router=express.Router();

router.get("/all-products",getAllProducts);

router.post("/add", validateProduct, addProductController);

router.get("/new",(req, res)=>{
    res.render("products/new");
})


router.get("/:id", async(req,res)=>{
    let {id}=req.params;
    let product=await Product.findById(id).populate("reviews");
    res.render('products/show',{product});
})

router.get("/edit/:id",editProductController);

router.patch("/edit/:id",validateProduct    , updateProductController);

router.delete('/:id', deleteProduct);

export default router;