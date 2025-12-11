import express from 'express';
import { connectDB } from './config/db.js';
import dotenv from 'dotenv';
import shopRoute from './routes/shopRoute.js';
import cors from 'cors';
import { getbarcode } from './controller/shopController.js';



dotenv.config();

const app = express();
app.use(express.json());
app.use(cors())

app.use('/api/shop',shopRoute) 
// app.get('/api/shop/scan/:qrcode',getbarcode) 
app.listen(3000,()=>{console.log('running on port 3000')
    connectDB();
}

)



