module.exports=function validate(req,res,next){
    if(req.session.user)
    {
        res.render('home',{title:"Home page",username:"Soorya"})
    }
    else
    {
        next();
    }
}