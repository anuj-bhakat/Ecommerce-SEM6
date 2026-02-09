import jwt from "jsonwebtoken";

export const isAuth=(req,res,next)=>{
    const {token}=req.cookies;
    if(token){
        const token1=jwt.verify(token,process.env.JWT_SECRET);
        req.user=token1;
        return next();
    }
    return res.redirect("/auth/trylogin");
}