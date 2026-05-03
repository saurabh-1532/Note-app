
const User = require('../models/userModel.cjs');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const jwtSecret = 'yourSuperSecretJwtKey';


exports.signup = async (req , res) => {
    const {email,password} = req.body;
    try{
        const existingUser = await User.findOne({email});
        if(existingUser) return res.status(400).json({message:"user already exists"});

        const hashedPassword = await bcrypt.hash(password,10);
        const newUser = await User.create({email,password:hashedPassword});

        const token = jwt.sign({id:newUser._id},jwtSecret,{expiresIn:"1d"});
        res.status(201).json({token});
    }catch(err){
        res.status(500).json({message:err.message});
    }
};

exports.login = async (req ,res) => {
    const { email, password } = req.body;
    try{
        const user = await User.findOne({email});
        if(!user) return res.status(400).json({message:"invalid email"});

        const isMatch = await bcrypt.compare(password, user.password);
        if(!isMatch) return res.status(400).json({message:"invalid password"});

        const token = jwt.sign({id:user._id},jwtSecret,{expiresIn:"1d"});
        res.json({token,user});
    }catch(err){
        res.status(500).json({message:err.message});
    }
};