const express=require('express');
const session = require('express-session');
const validate = require('../middleware/handle')

const router =express.Router();

require('dotenv').config();

const mail=process.env.MAIL;
const pass=process.env.PASS;

router.get('/',(req,res)=>{
    
    res.redirect('/login');
    
});

router.post('/login',(req,res)=>{
    const {email,password}=req.body;
    if(email=="" || password=="")
    {
        res.render('login',{title:"Login Page",message:"Empty credentials..!"})
    }

    else if(email==mail && password==pass)
    {
        req.session.user=true;
        res.redirect('/home');
    }else{
        res.render('login',{title:"Login Page",message:"Invalid credentials..!"})
    }
});

router.get('/logout',(req,res)=>{
    req.session.destroy();
    res.redirect('/login');
})

router.get('/home',validate,(req,res)=>{
    
    res.redirect('/login');
    
});

router.get('/login',validate,(req,res)=>{
    
    res.render('login',{title:"Login Page"});
})

module.exports=router;

