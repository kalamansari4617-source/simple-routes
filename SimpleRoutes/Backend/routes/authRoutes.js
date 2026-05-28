import express from 'express';
import User from '../models/User.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const router = express.Router();


// Register
router.post('/register', async(req,res)=>{

try{

const {name,email,password}=req.body;

// Check existing user
const existingUser = await User.findOne({email});

if(existingUser){
return res.status(400).json({
success:false,
message:'User already exists'
});
}

// Encrypt password
const hashedPassword = await bcrypt.hash(password,10);

// Save user
const user = await User.create({
name,
email,
password:hashedPassword
});

res.json({
success:true,
message:'User registered successfully',
user
});

}catch(error){

res.status(500).json({
success:false,
message:error.message
});

}

});


// Login
router.post('/login', async(req,res)=>{

try{

const {email,password}=req.body;

const user = await User.findOne({email});

if(!user){
return res.status(400).json({
success:false,
message:'User not found'
});
}

const isMatch = await bcrypt.compare(
password,
user.password
);

if(!isMatch){
return res.status(400).json({
success:false,
message:'Invalid password'
});
}

// Generate JWT token
const token = jwt.sign(
{
id:user._id,
email:user.email
},
process.env.JWT_SECRET,
{
expiresIn:'7d'
}
);

res.json({
success:true,
message:'Login successful',
token,
user:{
id:user._id,
name:user.name,
email:user.email
}
});

}catch(error){

res.status(500).json({
success:false,
message:error.message
});

}

});

export default router;