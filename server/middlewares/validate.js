import { productSchema,reviewSchema } from "../schema.js";

export const validateProduct = (req,res,next)=>{
    const {name,image,price,description,warranty}=req.body;

    const {error} = productSchema.validate({
        name,
        image,
        price,
        description,
        warranty,
    });

    if(error){
        const msg=error.details.map((err)=>err.message).join(', ');
        return res.status(400).render('error',{err:msg});
    }

    next();
};


export const validateReview = (req,res,next)=>{
    const {rating,comment}=req.body;
    const {error}=reviewSchema.validate({rating,comment});
    if(error){
        const msg=error.details.map((err)=>err.message).join(', ');
        return res.status(400).render('error',{err:msg});
    }

    next();
};