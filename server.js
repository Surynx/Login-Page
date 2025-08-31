const express=require('express');
const hbs=require('hbs');
const session=require('express-session');
const nocache=require('nocache');

const userRoute=require('./routes/user')


const app=express();

//remove cache
app.use(nocache());

//middleware
app.use(express.json());
app.use(express.urlencoded({extended:true}));

app.use(
  session({
    secret: "mySecretKey",
    resave: false,//only saved if something changes in req.session(it improves performence)
    saveUninitialized: true,//save new session if it empty
    cookie: {
      httpOnly: true, // prevents client-side JS from reading cookie
      secure: false, // set true only if using HTTPS
      sameSite: "strict", // cross-site is not allowed
      maxAge: 1000 * 60 * 60, // session lasts 1 hour
    },
  })
);



//static
app.use(express.static('public'));

app.set('view engine','hbs');

app.use('/',userRoute);

app.listen(3000,()=>console.log("Server is running at 3000 Port..."));