import express from "express"
import {app} from "./index"
import mongoose from "mongoose"
const coonecttoDB=async ()=>{
await mongoose.connect("mongodb+srv://mridul:mridul12@cluster0.6ahvm.mongodb.net/")
console.log("connected")

}
coonecttoDB()
app.listen(3000, () => {
    console.log("server is live ")})