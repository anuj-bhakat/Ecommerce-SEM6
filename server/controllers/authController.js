import User from "../models/userModel.js";
import jwt from "jsonwebtoken";

export const register = async (req,res)=>{
    const {name, email, password, role, address, contactNo, gender, dob}=req.body;
    const addressArray = address.split("\n").map(a => a.trim()).filter(Boolean);
    try{
        const user=new User({name, email, password, role, address:addressArray, contactNo, gender, dob});
        await user.save();
        res.status(201).json({ message: "User registered successfully" });
    }catch(err){
        res.status(400).json({ message: "Error registering user", error: err.message });
    }
};


export const login = async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user || !(await user.checkPassword(password))) {
      // return res.status(401).json({ message: "Invalid credentials" });
      return res.render("login",{ message: "Invalid credentials" })
    }
    // const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: "1h" });
    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET);
    // res.json({ token });
    res.cookie("token",token,{httpOnly:true});
    res.redirect("./profile");
  } catch (err) {
    res.status(500).json({ message: "Login error", error: err.message });
  }
};

export const logout = (req, res) => {
  res.cookie("token",null,{expires:new Date(Date.now())})
  res.render("home");
}


export const trylogin = (req, res) => {
  res.render("login");
}

export const tryregister = (req,res)=>{
  res.render("signup");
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