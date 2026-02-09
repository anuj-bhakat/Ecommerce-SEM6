import Product from "../models/productModel.js";

export const addProductController = async (req,res)=>{
    
    try{
        const {name,dateCreated,description,warranty,price,isAvailable,image}=req.body;
        const newProduct=new Product({
            name, dateCreated: new Date(),description,warranty,price,isAvailable, image
        });
        await newProduct.save();
    
        // res.send('New product has been added');
        res.redirect('/products/all-products');
    }catch(err){
        res.send('Failed to Add product to Database');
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
    res.status(500).send("Server Error");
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

    res.redirect(`/products/${updatedProduct._id}`);
  } catch (err) {
    console.error("Error updating product:", err);
    res.status(500).send("Something went wrong while updating the product");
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
        res.json({message:"Error Fetching the products"});
    }
}