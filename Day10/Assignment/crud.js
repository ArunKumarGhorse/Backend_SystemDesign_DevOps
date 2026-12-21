import express from "express"
import mongoose from "mongoose"
// import data from "data.js"
import Product from "./schema.js";
const app = express();

await mongoose.connect("mongodb+srv://arunghorse1_db_user:H6CGLg3UMRHEzLFd@cluster0.0h2tylm.mongodb.net/Products")

app.use(express.json());

// 1. Create product
app.post("/product", async (req,res)=>{
    const product = await Product.create(req.body);
    if(!product){
        res.send("invalid product details");
    }else{
        res.send({
            msg:"Product Create Successfully",
            product: product
        })
    }
})

// 2. Create multiple products
app.post("/product/bulk", async (req,res) => {
    const products = await Product.insertMany(req.body);
    res.send({
        msg:"Products Added Successfully",
        products: products
    });
})

// 3. Get all products
app.get("/products", async (req,res)=>{
    const products = await Product.find();
    res.send(products);
})

// 4. Get product by MongoDB id
app.get("/product/id/:id",async (req,res)=>{
    const product = await Product.findById(req.params.id);
    if(!product){
        res.send("Product not exist");
    }else{
        res.send(product);
    }
})

// 5. Get product by slug
app.get("/product/slug/:slug",async (req,res)=>{
    const product = await Product.findOne({slug:req.params.slug});
   if(!product){
        res.send("Product not exist");
    }else{
        res.send(product);
    }
})
// 6. Update product by slug
app.patch("/product/slug/:slug",async (req,res)=>{
    const product = await Product.findOneAndUpdate(
        {
            slug:req.params.slug
        },
        req.body,
        {new:true}
    );
    if(!product){
        res.send("Product not found!");
    }else{
        res.send({
            mgs:"Product updated successfully",
            product: product
        })
    }
})
// 7. Delete product by slug
app.delete("/product/slug/:slug",async (req,res)=>{
   const product =  await Product.findOneAndDelete({
    slug:req.params.slug
    });

    if(!product){
        res.status(404).send("Product Not Found!");
    }else{
        res.send("Product deleted Successfully");
    }
})

// 8. Search products by brand
app.get("/products/search/brand", async (req,res)=>{
    const product = await Product.find({brand:req.query.brand});
    res.send(product);
})
// 9. Search products by category
app.get("/products/search/category", async (req,res)=>{
    const products = await Product.find({catagory:req.query.catagory});
    res.send(products);
})

// 10. Search available products
app.get("/products/search/available",async (req,res)=>{
    const products = await Product.find({isAvailable:true});
    res.send(products);
})

// 11. Search out-of-stock products
app.get("/products/search/out-of-stock", async (req,res)=>{
    const products = await Product.find({stock:0});
    res.send(products);
})

// 12. Search products by brand and category
app.get("/products/search/brand-category",async (req,res)=>{
    const products = await Product.find({
        brand:req.query.brand,
        category:req.query.catagory
    })
    res.send(products);
})
app.listen(3000,()=>{
    console.log("App is listioning at PORT 3000");
})