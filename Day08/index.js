import express from "express"
import fs from "fs"


const app = express();
app.use(express.json());

const DBPATH = "./database.txt";

function readDB(){
    const data = fs.readFileSync(DBPATH,"utf-8");
    return JSON.parse(data);
}
function writeDB(data){
    fs.writeFileSync(DBPATH,JSON.stringify(data,null,2));
}
app.get("/",(req,res)=>{
    res.send("Welcome to home page");
})

app.get("/user",(req,res)=>{
    const allUsers = readDB();
    res.json(allUsers);
})

app.get("/user/:accountNumber",(req,res)=>{
    const userAcc = req.params.accountNumber;
    const Accounts = readDB();
    const fetchUser = Accounts.find((user)=>user.accountNumber==userAcc);
     if (!fetchUser) {
        return res.status(404).send("User not found");
    }
    res.json(fetchUser);
})


app.post("/user",(req,res)=>{
    const user = req.body;
    const Accounts = readDB();
    Accounts.push(user);
    writeDB(Accounts);
    res.send(user);
    // req.send(`${user.name}'s Details update successfully`)
})

app.delete("/user",(req,res)=>{
    const user = req.body;
    const Accounts = readDB();
    const newAccounts = Accounts.filter((id)=>id.accountNumber!=user.accountNumber);
    writeDB(newAccounts);
    res.send("User Deleted successfully");
})



app.listen(3000,()=>{
    console.log("Server is Listening at PORT: 3000");
})