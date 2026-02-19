import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
// import { supabase } from "./supabase.js";
import productRoutes from "./routes/productRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import reviewRoutes from "./routes/reviewRoutes.js";
import path from "path";
import cookieParser from "cookie-parser";
import session from "express-session";
import flash from "connect-flash";
import passport from "passport";
import LocalStrategy from "passport-local";
import seedDb from "./seed.js";
import methodOverride from "method-override";
import User from "./models/userModel.js";


dotenv.config();

const app=express();
app.use(cors());
app.use(methodOverride('_method'));
app.use(express.json());
app.use(express.static(path.join(path.resolve(),'/public')));
app.use(express.urlencoded({extended:true}));
app.use(cookieParser("MyRandom$ecret"));
app.set('view engine','ejs');
app.set('views',path.join(path.resolve(),'/views'));

const sessionConfig ={
    secret:"idontwanttoshare",
    resave:false,
    saveUninitialized:true,
    cookie:{
        httpOnly:true,
        expires:Date.now()+1000*60*60*24*7,
        maxAge: 1000*60*60*24*7,
    },
};
app.use(session(sessionConfig));
app.use(flash());
app.use(passport.initialize());
app.use(passport.session());

// passport.use(new LocalStrategy(User.authenticate()));
passport.use(new LocalStrategy({
    usernameField: "email"
}, User.authenticate()));
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

app.use((req,res,next)=>{
    res.locals.currentUser=req.user;
    res.locals.success=req.flash("success");
    res.locals.error=req.flash("error");
    next();
})


app.use("/products",productRoutes);
app.use("/review",reviewRoutes);
app.use("/auth",authRoutes);
// app.use(authRoutes);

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
    res.redirect("/products/all-products");
});


app.get('/setcookie',(req,res)=>{
    res.cookie("mode","light");
    res.cookie("location","delhi");
    res.cookie("username","user1");
    res.send("sent you cookie successfully");
});


app.get("/greet",(req,res)=>{
    const {username}=req.cookies;
    res.send(`Hii ${username}, hope you are going good`);
});


app.get("/getsignedcookie",(req,res)=>{
    res.cookie("earthquake","aaya",{signed:true});
    res.send("cookie sent");
});

app.get("/show",(req,res)=>{
    res.send(req.signedCookies);
});

app.get("/viewcount",(req,res)=>{
    if(req.session.count) req.session.count+=1;
    else req.session.count=1;

    res.send(`${req.session.count} baar aa gya hai`);
})


app.get("/setname",(req,res)=>{
    req.session.username="user 2";
    res.redirect("/greet-session");
})

app.get("/greet-session",(req,res)=>{
    const {username="anonymous"}=req.session;
    res.send(`Hi from ${username}`);
})