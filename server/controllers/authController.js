import passport from "passport";
import User from "../models/userModel.js";
import jwt from "jsonwebtoken";

export const register = async (req,res,next)=>{
    const {name, email, password, role, address, contactNo, gender, dob}=req.body;
    const addressArray = address.split("\n").map(a => a.trim()).filter(Boolean);
    try{
        const user=new User({name, email, role, address:addressArray, contactNo, gender, dob});
        const newUser=await User.register(user,password);
        req.login(newUser,(err)=>{
          if(err) return next(err);
          req.flash("success","Welcome! You are registered successfully");
          return res.redirect("/products/all-products");
        });
    }catch(err){
      req.flash("error",err.message);
      res.redirect("/auth/tryregister");
      // res.redirect(`auth/${err.message}`);
      // res.status(400).json({ message: "Error registering user", error: err.message });
    }
};

export const login = [
  passport.authenticate("local",{
    failureRedirect:"/auth/trylogin",
    failureFlash:true,
  }),
  (req,res)=>{
    req.flash("success",`Welcome back ${req.user.email}`);
    res.redirect("/products/all-products");
  },
];

export const logout = (req, res) => {
  req.logout(()=>{
    req.flash("success","see you again");
    res.redirect("/auth/trylogin");
  });
}


export const trylogin = (req, res) => {
  res.render("auth/login");
}

export const tryregister = (req,res)=>{
  res.render("auth/signup");
}


export const profile = async (req, res) =>{
  try{
    const user = await User.findById(req.user.id).select("-password");
    if(!user) return res.redirect("/auth/trylogin");
    res.render("profile", { user });
  }catch(err){
    res.redirect("/auth/trylogin");
  }
}