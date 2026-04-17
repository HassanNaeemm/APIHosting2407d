//Mongo DB Connectivity
var {MongoClient} =require('mongodb')
var mongoserver = new MongoClient(process.env.MONGO_URI)


//Node Server Creation 
var express =  require('express')
var apiserver = express();
apiserver.use(express.json())

mongoserver.connect()

//JSONWEBTOKEN
var jwt = require('jsonwebtoken')

var secretkey = process.env.JWT_SECRET
//API - public 
apiserver.get('/userssimple', async(req,res) =>{
    var users =  await mongoserver.db('testdb').collection('users').find().toArray()
     res.json(users)
    
})

apiserver.get('/users', auth,async(req,res) =>{
     res.json({"success":"User Data"})
    
})

apiserver.get('/sample',auth,async(req,res)=>{
    res.json({"success":"Printed"})
})

//Login API

apiserver.post('/login',async(req,res) =>{
    var data = req.body
    if(data.name == "admin" && data.pass == "123")
    {
        var token = jwt.sign({name:data.name},secretkey)
          res.json({token})
    }
    else
    {
        res.json({"Error":"Invalid Credentials"})
    }

})

function auth(req,res,next)
{
    var token = req.headers.authorization
    if(token)
    {
        jwt.verify(token,secretkey)
        next();
    }
    else
    {
        res.json({"error":"Invalid Or No token Found"})
    }

}


apiserver.listen(3000)