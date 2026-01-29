const express = require("express");
const connectDb = require('./config/db');
const User=require('./models/Users');
const Product = require("./models/products");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const app = express()
app.use(cors());
require("dotenv").config()
app.use(express.json());
connectDb()


app.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        
        console.log("Login attempt for:", email);
        
       
        const user = await User.findOne({ email });
        if (!user) {
            console.log("User not found");
            return res.status(401).json({ message: "Invalid credentials" });
        }
        
        console.log("User found:", user.name);
        
    
        let isPasswordValid = false;
        
      
        try {
            isPasswordValid = await bcrypt.compare(password, user.password);
        } catch (error) {
            
            isPasswordValid = (password === user.password);
        }
        
        if (!isPasswordValid) {
            console.log("Invalid password");
            return res.status(401).json({ message: "Invalid credentials" });
        }
        
        console.log("Login successful for:", email);
        
        res.json({
            message: "Login successful",
            user: {
                id: user._id,
                name: user.name,
                email: user.email
            }
        });
        
    } catch (error) {
        console.error("Login error:", error);
        res.status(500).json({ message: "Server error" });
    }
});

app.get('/users', async (req, res) => {
    try {
        const users = await User.find().select('name email'); 
        console.log("Users found:", users.length);
        res.json(users);
    } catch (error) {
        console.error("Error fetching users:", error);
        res.status(500).json({ message: "Server error" });
    }
});

app.post('/auth/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        
        console.log("Auth login attempt for:", email);
        
       
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(401).json({ message: "Invalid credentials" });
        }
        
       
        let isPasswordValid = false;
        try {
            isPasswordValid = await bcrypt.compare(password, user.password);
        } catch (error) {
            isPasswordValid = (password === user.password);
        }
        
        if (!isPasswordValid) {
            return res.status(401).json({ message: "Invalid credentials" });
        }
        
        res.json({
            message: "Login successful",
            user: {
                id: user._id,
                name: user.name,
                email: user.email
            }
        });
        
    } catch (error) {
        console.error("Auth login error:", error);
        res.status(500).json({ message: "Server error" });
    }
});


app.post('/register', async (req, res) => {
    try {
        const { name, email, password, confirmPassword } = req.body;
        
        console.log("Registration attempt for:", email);
        
       
        if (!name || !email || !password || !confirmPassword) {
            return res.status(400).json({ message: "All fields are required" });
        }
        
      
        if (password !== confirmPassword) {
            console.log("Passwords do not match for:", email);
            return res.status(400).json({ message: "Passwords do not match" });
        }
        
        if (password.length < 6) {
            return res.status(400).json({ message: "Password must be at least 6 characters long" });
        }
        
      
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            console.log("User already exists:", email);
            return res.status(400).json({ message: "User already exists with this email" });
        }
        
        
        const hashedPassword = await bcrypt.hash(password, 10);
    
        const newUser = new User({
            name,
            email,
            password: hashedPassword
        });
        
        await newUser.save();
        console.log("New user registered:", email);
        
        res.status(201).json({
            message: "User registered successfully",
            user: {
                id: newUser._id,
                name: newUser.name,
                email: newUser.email
            }
        });
        
    } catch (error) {
        console.error("Registration error:", error);
        res.status(500).json({ message: "Server error during registration" });
    }
});


app.post('/auth/register', async (req, res) => {
    try {
        const { name, email, password, confirmPassword } = req.body;
        
        console.log("Auth registration attempt for:", email);
        
      
        if (!name || !email || !password || !confirmPassword) {
            return res.status(400).json({ message: "All fields are required" });
        }
        
       
        if (password !== confirmPassword) {
            console.log("Passwords do not match for:", email);
            return res.status(400).json({ message: "Passwords do not match" });
        }
        
      
        if (password.length < 6) {
            return res.status(400).json({ message: "Password must be at least 6 characters long" });
        }
        
       
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: "User already exists with this email" });
        }
        
       
        const hashedPassword = await bcrypt.hash(password, 10);
        
        const newUser = new User({
            name,
            email,
            password: hashedPassword
        });
        
        await newUser.save();
        console.log("New user registered via auth:", email);
        
        res.status(201).json({
            message: "User registered successfully",
            user: {
                id: newUser._id,
                name: newUser.name,
                email: newUser.email
            }
        });
        
    } catch (error) {
        console.error("Auth registration error:", error);
        res.status(500).json({ message: "Server error during registration" });
    }
});

const path = require("path")

app.use("/images", express.static(path.join(__dirname, "images")))
app.get('/products', async(req, res)=>
{
    const data=await Product.find()
    console.log('Products API called - Found:', data.length, 'products')
    res.send(data)
})


app.get('/api/products', async(req, res)=>
{
    const data=await Product.find()
    console.log('API Products called - Found:', data.length, 'products')
    res.send(data)
})

app.get('/products/:id', async(req, res)=>
{
    const data=await Product.findById(req.params.id)
    console.log('Records: ', data)
    res.send(data)


})


app.post('/products', async(req, res) => {
    const data = req.body;
    const newProduct=new Product(data)
    await newProduct.save()
    console.log(newProduct)
    res.send('Data Addedd Successfully!')


})
app.put('/products/:id', async (req, res) =>
    {
    const data = req.body;
    console.log(req.params.id, req.body)
    const updateProduct = await Product.findByIdAndUpdate(req.params.id, data)
    res.send("product got updated")
})
 app.delete('/products/:id', async(req, res) =>{
    const data = await Product.findByIdAndDelete(req.params.id)
     res.send(data)
})
app.listen(process.env.PORT, ()=>
{
    console.log('Server Started Successfully!')
})

 