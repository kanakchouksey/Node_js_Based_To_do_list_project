import express from 'express'
import path from 'path'
import { MongoClient,ObjectId } from 'mongodb'
import { connect } from 'http2'

const app = express()
const publicPath=path.resolve("public")
app.use(express.static(publicPath))
app.set('view engine','ejs')

const databaseName="Tasks"
const collectionName="todo"
const url="mongodb://localhost:27017"

const client=new MongoClient(url)


const connection =async ()=>{
    const connect = await client.connect()
   return await connect.db(databaseName)
}

app.use(express.urlencoded({extended:false}))


app.get("/",async(req,resp)=>{
    const db = await connection()
    const collection = db.collection(collectionName)
    const data = await collection.find().toArray()
    console.log(data)

    resp.render("list",{data})
})


app.get("/add",(req,resp)=>{
    resp.render("add")
})


app.get("/update",(req,resp)=>{
    resp.render("update")
})


app.post("/update",(req,resp)=>{
    resp.redirect("/")
})




app.post("/add", async (req,resp)=>{
    const db = await connection()
    const collection = db.collection(collectionName)
    const result = collection.insertOne(req.body)
    console.log(req.body)
    if(result){
        
    resp.redirect("/")

    }

    else{
        resp.redirect("/add")
    }
})


app.get("/delete/:id", async (req,resp)=> {
    console.log(req.params.id)
    const db = await connection()
    const collection = db.collection(collectionName)
    const del= await collection.deleteOne({_id:new ObjectId(req.params.id)})
    console.log(del)

})

app.listen(3200)
