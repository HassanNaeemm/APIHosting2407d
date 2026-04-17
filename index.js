var {MongoClient} = require('mongodb')
var mongo = new MongoClient('mongodb://localhost:27017/')

//server Create
//Import 
var express = require('express')
//Use
var server = express();
server.use(express.json())

//Rest API
server.get('/users',async(req,res) =>{
  // console.log("Working Api - Users API")
  mongo.connect()
  var users =await mongo.db('db2407d').collection('users').find().toArray()
  res.json(users)
})
server.get('/products',async(req,res) =>{
  console.log("Working Api - Products API")
})


//Filhal k liye get likha hai
server.get('/adduser',async(req,res)=>{
  mongo.connect()
 var query = mongo.db('db2407d').collection('users').insertOne({name:"Test",email:"test@gmail.com"})
 if(query)
 {
  res.json("User Added")
 }
 else
 {
  res.json("Error while adding user")
 }
})
// server.post()
// server.put()
// server.delete()



//POST
server.post('/addcustomuser',async(req,res)=>{
 mongo.connect()
 var uname = req.query.name
 var uemail = req.query.email
 var query = mongo.db('db2407d').collection('users').insertOne({"name":uname,"email":uemail})
 if(query)
 {
  res.json("User Added")
 }
 else
 {
  res.json("Error while adding user")
 }

})

server.delete('/delete',async(req,res)=>{
  var uname = req.query.name

  var query =   mongo.db('db2407d').collection('users').deleteOne({"name":uname})
  if(query)
  {
    res.json("user deleted")
  }
  else
  {
    res.json("error while deleting")
  }
})




//Server Usage
server.listen(3000)

























// var http = require("http");

// var { MongoClient } = require("mongodb");
// var mongo = new MongoClient("mongodb://localhost:27017/");

// mongo
//   .connect()
//   .then(() => {
//     console.log("MongoDB Connected");
//   })
//   .catch((err) => {
//     console.log("Connection Error:", err);
//   });
// //logics
// var server = http.createServer(async (req, res) => {
//   if (req.url === "/users") {
//     try {
//       var result = await mongo.db("ecommerce2407d").collection("products").find().toArray();
//       console.log(result)
//     } catch (err) {
//       console.log(err)
//     }
//   }

//   if (req.url == "/xyz") {
//     console.log("Xyz Data");
//     res.write("Xyz Data");
//     res.end();
//   }
// });

// //Connectivity
// server.listen(4000, () => {
//   console.log("Server is running");
// });
