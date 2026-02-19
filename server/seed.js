import Product from "./models/productModel.js";

const products=[{
	"name": "iPhone",
    "dateCreated": new Date(),
    "warranty": 2,
    "price": 35000,
    "isAvailable":true,
    "image":"https://unsplash.com/photos/a-white-phone-with-a-black-frame-on-a-pink-background-_HB3Y1wGlxw"
},{
    "name": "Laptop",
    "dateCreated": new Date(),
    "warranty": 3,
    "price": 70000,
    "isAvailable":true,
    "image":"https://plus.unsplash.com/premium_photo-1681302547899-9339f12aca53?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
}]


const seedDb = async ()=>{
    await Product.insertMany(products);
    await Product.deleteMany();
}


export default seedDb;