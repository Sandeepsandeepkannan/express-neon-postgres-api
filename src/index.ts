import {Client } from "pg"
import  express  from "express"

const app= express()
app.use(express.json());

const client= new Client("postgresql://neondb_owner:npg_7jvhIJW0NuPO@ep-snowy-base-ahhxxth8-pooler.c-3.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require")

client.connect()

app.post("/signup",async(req,res)=>{
    const username=req.body.username;
    const email=req.body.email;
    const password=req.body.password
    console.log("data came")
  
    const insertquery=`insert into usertable(username,email,password) values($1,$2,$3)`
    const dataquery= await client.query(insertquery,[username,email,password])

    res.json({message:"you have signed up successfully "})

    console.log("successfully signed up and data saved in the backend")

    

})

app.listen(3000)