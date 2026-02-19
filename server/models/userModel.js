import mongoose from "mongoose";
// import bcrypt from "bcrypt";
import passportLocalMongoose from "passport-local-mongoose";


const userSchema=new mongoose.Schema({
    name:{type:String, required:true},
    email:{type:String, required:true, unique:true},
    // password:{type:String,required:true},
    role:{type:String,required:true},
    address: { type: [String], required: true },
    contactNo:{type:Number,required:true},
    gender:{type:String,required:true},
    dob:{type:String,required:true},
    dateCreated:{type:Date,default:Date.now},
});


// userSchema.pre("save", async function(){
//     if(this.isModified("password"))
//     this.password=await bcrypt.hash(this.password,10);
// });

// userSchema.methods.checkPassword = function(password){
//     return bcrypt.compare(password,this.password);
// };

// userSchema.plugin(passportLocalMongoose.default);
userSchema.plugin(passportLocalMongoose.default, {
    usernameField: "email"
});


const User=mongoose.model("User",userSchema,"Users");

export default User;