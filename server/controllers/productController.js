import Product from "../models/productModel.js";

export const addProductController = async (req,res)=>{
    
    try{
        const {name,description,warranty,price,isAvailable,image}=req.body;
        const newProduct=new Product({
            name,description,warranty,price,isAvailable, image
        });
        await newProduct.save();
    
        // res.send('New product has been added');
        req.flash("success", "Product added successfully");
        res.redirect('/products/all-products');
    }catch(err){
      req.flash("error", "Product could not be added");
      res.status(500).render('error',{err:err.message});
      // res.send('Failed to Add product to Database');
    }
}


export const editProductController = async (req,res)=>{
  try {
    const { id } = req.params;
    const product = await Product.findById(id);

    if (!product) {
      return res.status(404).send("Product not found");
    }

    res.render("products/edit", { product });
  } catch (error) {
    console.error(error);
    // res.status(500).send("Server Error");
    res.status(500).render('error',{err:error.message});
  }
}


export const updateProductController = async (req, res) => {
  try {
    const { id } = req.params;

    let { name, image, price, description, warranty, isAvailable } = req.body;

    isAvailable = isAvailable === "true";

    const updatedProduct = await Product.findByIdAndUpdate(
      id,
      { name, image, price, description, warranty, isAvailable },
      { new: true, runValidators: true }
    );

    if (!updatedProduct) {
      return res.status(404).send("Product not found");
    }
    req.flash("success", "Product edited successfully");
    res.redirect(`/products/${updatedProduct._id}`);
  } catch (err) {
    console.error("Error updating product:", err);
    // res.status(500).send("Something went wrong while updating the product");
    res.status(500).render('error',{err:err.message});
  }
};


export const getAllProducts = async (req,res)=>{
    try{
        let {availability}=req.query;
        if(availability===undefined) availability=true;
        const products=await Product.find({isAvailable:availability});
        if(!products){
            res.json({message:"No products available"})
        }
        // res.json({message:"Products found", products});
        res.render("products/index",{products});
    }catch(err){
        // res.json({message:"Error Fetching the products"});
        res.render('error',{err:err.message});
    }
}


export const deleteProduct = async (req,res)=>{
  try{
    const {id}=req.params;
    await Product.findByIdAndDelete(id);
    req.flash("success", "Product deleted successfully");
    res.redirect('/products/all-products');
  }catch(err){
    // res.json({message:"Error Deleting Product"});
    res.render('error',{err:err.message});
  }
}