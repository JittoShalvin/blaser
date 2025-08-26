const express = require("express");
const mdb = require("mongoose");
const dotenv = require("dotenv");
const bcrypt = require("bcrypt");
const Signup = require('./models/SignupSchema');

const app = express();
app.use(express.json());
const PORT = 3001;
dotenv.config();
const cors = require('cors');

// Allow requests from your Vercel domain
const corsOptions = { 
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  credentials: true,
};

app.use(cors(corsOptions));




// console.log(process.env.MONGODB_URL);

mdb
  .connect(process.env.MONGO_URL)
  .then(() => {
    console.log("Connection sucessfull");
  })
  .catch((err) => {
    console.log("Check your connection string", err);
  });

app.get("/", (req, res) => {
    console.log("first")
  res.send("<h1>HIII</h1>");
});

app.post("/signup", async(req, res) => {
  try {
    const {userName,email,password,userType} = req.body
    const hashedPassword = await bcrypt.hash(password, 10);
    const newSignup = new Signup({
      userName:userName,
      email: email,
      password: hashedPassword,
      userType: userType
      
    })
    await newSignup.save();
    console.log("Signup successful");
    res.status(201).json({ message: "Signup Successful", isSignup: true });
  } catch (err) {
    console.log(err);
    res.status(201).json({ message: "Signup unsuccessful", isSignup: false });
  }
});

app.get('/getsignupdetails', async(req,res)=>{
  const signup = await Signup.find();
  console.log(signup)
  res.send("signup details fetched");
})

app.post('/login',async(req,res)=>{
  console.log("welcome to login");
  try{
    const {email,password}=req.body;
    const existingUser=await Signup.findOne({email :email});
    console.log(existingUser);
    if(existingUser){
      const isValidpass= await bcrypt.compare(password,existingUser.password);
      console.log(isValidpass)
      if(isValidpass){
        res.status(201).json({message:"Login successful", isLogin:true, userType:existingUser.userType })
      }
      else{
        res.status(201).json({message:"Invalid Password", isLogin:false});
      }
    }
    else{
      res.status(201).json({message:"User not found!! Signup !!", isLogin:false})
    }
  }
  catch(error){
    console.log("User not found!!! Signup First!!!")
    res.status(201).json({message:"Login error", isLogin:false})
  }
})

/*app.get("/getusertype", async (req, res) => {
  try {
    const { email } = req.query;

    if (!email) {
      return res.status(400).json({ message: "Email is required" });
    }

    const user = await Signup.findOne({ email });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({ userType: user.userType }); // assuming your schema has "userType" field
  } catch (err) {
    console.error("Error fetching userType:", err);
    res.status(500).json({ message: "Server error" });
  }
});*/

app.listen(PORT, () => {
  console.log("Server started successfully");
});