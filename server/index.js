import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
// import { supabase } from "./supabase.js";
import productRoutes from "./routes/productRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import path from "path";
import cookieParser from "cookie-parser";
import seedDb from "./seed.js";
import methodOverride from "method-override";


dotenv.config();

const app=express();
app.use(cors());
app.use(methodOverride('_method'));
app.use(express.json());
app.use(express.static(path.join(path.resolve(),'/public')));
app.use(express.urlencoded({extended:true}));
app.use(cookieParser());
app.set('view engine','ejs');
app.set('views',path.join(path.resolve(),'/views'));
app.use("/products",productRoutes);
app.use("/auth",authRoutes);

const PORT=process.env.PORT;

mongoose.connect(process.env.MONGO_URI)
.then(()=>{
    console.log('Database Connected Successfully')
    app.listen(PORT,()=>{
        console.log(`Server is up and running on PORT : ${PORT}`);
    })
})
.catch((err)=>{
    console.log('Error connecting to database',err)
})

// seedDb();

app.get("/home",(req,res)=>{
    res.render("home");
})

app.get("/",(req,res)=>{
    // res.send('Ecommerce Server is Running . . .');
    res.redirect("/home");
});


