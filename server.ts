import express from "express"
import {app} from "./index"
import mongoose from "mongoose"
const coonecttoDB=async ()=>{
await mongoose.connect(process.env.MONGO_URL as string)
console.log("connected")

}
coonecttoDB()
app.listen(3000, () => {
    console.log("server is live ")})