import express from "express";
import { addProductController,deleteProduct,editProductController,getAllProducts, updateProductController } from "../controllers/productController.js";
import Product from "../models/productModel.js";
import { validateProduct } from "../middlewares/validate.js";
import { isLoggedIn } from "../middlewares/auth.js";

const router=express.Router();

router.get("/all-products",getAllProducts);

router.post("/add", isLoggedIn, validateProduct, addProductController);

router.get("/new",isLoggedIn, (req, res)=>{
    res.render("products/new");
})


router.get("/:id", async(req,res)=>{
    let {id}=req.params;
    let product=await Product.findById(id).populate("reviews");
    res.render('products/show',{product});
})

router.get("/edit/:id",isLoggedIn, editProductController);

router.patch("/edit/:id",isLoggedIn, validateProduct, updateProductController);

router.delete('/:id',isLoggedIn, deleteProduct);

export default router;