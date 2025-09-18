import express, { Express, Request, Response } from "express";
import mongoose from "mongoose";
// import jwt from "jsonwebtoken";
// import { bcrypt } from 'bcryptjs';
import dotenv from 'dotenv';

dotenv.config();

const PORT = process.env.PORT;
const DATABASE_URL = process.env.DATABASE_URL;

if (!DATABASE_URL) {
  console.error("DATABASE_URL is not defined in the environment.")
  process.exit(1)
} 

const app: Express = express();
app.use(express.json());

mongoose.connect(DATABASE_URL).then(() => {
  console.log("Successfully connected to Database.");
}).catch((err) => {
  console.error("Connection error", err)
})

app.get('/', (req: Request, res: Response) => {
  res.send('Hello World!')
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`)
} )