import express from 'express'
import cors from 'cors'
import 'dotenv/config.js'
import connectDb from './configs/db.js'
import {clerkMiddleware} from "@clerk/express"
import { serve } from "inngest/express";
import { inngest, functions } from "./inngest/inngest.js"

const app = express()
const port = 3000

await connectDb()
app.use(express.json())
app.use(cors())
app.use(clerkMiddleware())


app.get("/",(req,res)=>{
    res.send("Server is Live")
})

app.use("/api/inngest", serve({ client: inngest, functions }));

app.listen(port,()=>console.log(`Server is listening at port http://localhost:${port}`))

