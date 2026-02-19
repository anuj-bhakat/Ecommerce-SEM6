import jwt from "jsonwebtoken";


export const isLoggedIn = (req,res,next)=>{
    if(!req.isAuthenticated()){
        req.flash("error","Please login first");
        return res.redirect("/auth/trylogin");
    }
    next();
};