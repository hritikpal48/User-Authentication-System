import express from "express"
import mongoose from "mongoose"
import cors from "cors"
import chalk from "chalk"
import auth from "./routes/auth.js"
import dotenv from "dotenv"


const app=express()


app.use(express.json());
app.use(cors());


dotenv.config({path: './dev.config'})
let port=process.env.PORT;
let host=process.env.HOST;
let db_url=process.env.MONGO_DB_LOCAL_URL;
let jwtSecret=process.env.JWT



mongoose.connect(db_url)
.then((resp)=>{console.log("mongoDb is connected")})

.catch((err)=>{console.log(err)
    process.exit(1)})


  
  app.use('/api/auth', auth);
  
  
app.listen(port, host, (err) => {
    if (err) throw err
    console.log(chalk.bgRed(`server is running on http://${host}:${port}`))
})  

