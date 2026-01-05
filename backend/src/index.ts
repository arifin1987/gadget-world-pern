import express from "express"
import cors from "cors";
import { ENV } from "./config/env";
import { clerkMiddleware } from '@clerk/express'

const app = express();
app.use(cors({origin:ENV.FRONTEND_URL}));
app.use(clerkMiddleware());//auth obj will be attached to the req
app.use(express.json()); //parses JSON request bodies.
app.use(express.urlencoded({extended:true})); //parses form data (like html forms)

app.get("/", (req,res)=>{
    res.json({
        message:"Welcome to productivity API - powered by postgresSQL, Drizzle ORM & clerk Auth",
        endpoints:{
            users: "/api/users",
            products: "/api/products",
            comment: "/api/comments"
        }
    })
})

app.listen(ENV.PORT, ()=>{
    console.log("Server is up and running on port:",ENV.PORT)
})