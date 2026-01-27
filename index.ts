import express from "express";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import cors from "cors";

import { contentModel, userModel, LinkModel } from "./db";
export const app = express();
app.use(express.json());
app.use(cors())
import { auth } from "./middleware/auth";

import { generateHash } from "./hash";

import dotenv from 'dotenv';

dotenv.config();


// Signup Route
app.post("/api/v1/signup", async (req, res): Promise<any> => {
  const { username, password } = req.body;
  const existinguser = await userModel.findOne({ username });
  if (existinguser) {
    return res.status(403).json({ error: "already exist" });
  }
  const hashedPassword = await bcrypt.hash(password, 10);
  try {
    await userModel.create({
      username: username,
      password: hashedPassword,
    });
    res.json({ message: "User signed up" });
  } catch (e) {
    return res.status(500).json({ message: "server error" });
  }
});

app.post("/api/v1/signin", async (req, res): Promise<any> => {
  const { username, password } = req.body;
  try {
    const existinguser = await userModel
      .findOne({ username })
      .select("+password");
    if (!existinguser) {
      return res.json({ Message: "no account exist" });
    }
    const comparePassword = await bcrypt.compare(
      password,
      existinguser.password
    );

    if (!comparePassword) {
      return res.json({ message: "password incorrect" });
    }

    const token = jwt.sign({ id: existinguser._id }, process.env.JWT_SECRET as string);
    console.log("Generated JWT Token:", token);
    res.status(200).json({ token });
  } catch (error) {
    console.error("Signin error:", error);
    res.status(500).json({ error: "Server error. Please try again later." });
  }
}); 
app.post("/api/v1/content", auth, async (req, res): Promise<void> => {
  // res.json({message:"hello"})
  const userId = req.userId;
  const { link, title, type,text } = req.body;
  try {
    const content = await contentModel.create({
      link: link,
      title: title,
      type: type,
      userId: userId,
      text: text
    }); 
    res.status(200).json({
      message: content,
    });
  } catch (err) {
    console.log(err);
    res.json({ message: "internal error" });
  }
});

app.get("/api/v1/contents", auth, async (req, res) => {
  const _id = req.userId;
  const content = await contentModel
    .find({ userId: _id })
    .populate("userId", "username");
  res.json(content);
});

app.delete("/api/v1/contents", auth, async (req, res) => {
  const {contentId} = req.body;
  console.log("body:", req.body);
  console.log("contentId:", req.body.contentId);
  console.log("userId from token:", req.userId);
  if(!contentId){
    res.status(400).json({message:"contentId is required"})
    return
  }
  await contentModel.deleteOne({
    _id: contentId,
     userId: req.userId,
  });
  res.json({ message: "deleted" });
});

app.post("/api/v1/brain/share", auth, async (req, res) => {
  const { share } = req.body;
  if (share) {
    const existedlink = await LinkModel.findOne({
      userId: req.userId,
    });
    if (existedlink) {
         res.json({
         hash: existedlink.hash,
         });
      return 
    }
    const hash = generateHash();
    await LinkModel.create({
      hash: hash,
      userId: req.userId,
    });

    res.json({
      link: hash,
    });
  }
  else {
    await LinkModel.deleteOne({
      userId: req.userId,
    });

    res.json({
      message: "link deleted",
    });
  }
});

app.get("/api/v1/brain/:share", async (req, res) => {
  const hash = req.params.share;

  const link = await LinkModel.findOne({
    hash: hash,
  });
  if (!link) {
    res.json({
      message: " incorrect or expired link ",
    });
    return;
  }
  const content = await contentModel
    .find({
      userId: link.userId,
    })
    .populate("userId", "username");
  // const user = await userModel.findOne({
  //    userId: link.userId
  // })
  res.json({
    content: content,
  });
});
















































































































































































