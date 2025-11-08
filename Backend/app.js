import express, { json } from 'express';
import { connect } from 'mongoose';
import cors from 'cors';
import userRouter from './Routes/userCRUD.js';
import dotenv from "dotenv";
dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/user',userRouter);

const port = process.env.PORT;
const mongoose_uri = process.env.MONGOOSE_URI;

connect(mongoose_uri)
    .then(()=> {
        console.log("MongoDB connected successfully");
        app.listen(port,()=>{
            console.log(`Server running on port ${port}`)
        })
    })
    .catch(err => console.log("MongoDB connecting error : ",err));

