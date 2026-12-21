import express from "express"
import mongoose from "mongoose"
// import data from "./data.js"
import Customer from "./userSchema/index.js";

const app = express();
await mongoose.connect("mongodb+srv://arunghorse1_db_user:H6CGLg3UMRHEzLFd@cluster0.0h2tylm.mongodb.net/customers")

app.use(express.json());

// create customer
app.post("/customer", async (req, res) => {
    const customer = await Customer.create(req.body);
    if (!customer) {
        res.send("invalid customer details");
    } else {
        res.json({
            msg: "User Created Succesfully",
            user: customer
        })
    }

})
// app.get("/customer", (req, res) => {
//     const user = req.body;
//     const newUser = Customer.insertOne(user);
//     res.send({
//         msg: "All users details",
//         users: newUser
//     });
// })

// bulk insertion 
app.post("/customer/bulk", async(req, res) => {
    const customers = req.body;
   const users  =  await Customer.insertMany(req.body);
    res.send({msg:"users added succesfully",
        user:users
}); 
}) 

// update balance
app.patch("/customer/deposite",async (req,res)=>{
    const accNum = Number(req.query.accountNumber);
    const balance = Number(req.query.balance);
    const customer = await  Customer.findOne({accountNumber:accNum});
     if (!customer) {
        return res.status(404).json({ msg: "Customer not found" });
    }

    customer.balance += balance;
    await customer.save();

    res.json({
        msg: "Deposit successful",
        customer
    });
})


app.listen(3000, () => {
    console.log("Server is listening on PORT 3000");
})