import 'dotenv/config';
import cookieParser from 'cookie-parser';
import express from 'express';
import mongoose from 'mongoose';
import credentials from './Middleware/credentials.ts';
import cors from 'cors';
import corsOption from './config/corsOptions.ts';
import { logger } from './Middleware/logEvents.ts';
import type { Request, Response } from 'express'; // Explicit type import
import { connectDB } from './config/dbConn.ts';
import { getAllProduce } from './controller/produceController.ts';
import placeOrder from './route/placeOrder.ts';
import tokenRefresh from './route/refresh.ts';
import login from './route/auth.ts';
import logout from './route/logout.ts';
import manipulateInventory from './route/inStock.ts';
import verifyJWT from './Middleware/verifyJWT.ts';
import register from './route/register.ts';

const app = express();
const port = process.env.PORT || 3000;

// Connect to MongoDB
connectDB();

app.use(credentials);

app.use(cors(corsOption));

app.use(logger);

app.use(express.json());

app.use(cookieParser())

app.use('/inventory', getAllProduce);

app.use('/register', register);
app.use('/auth', login);
app.use('/logout', logout);
app.use('/refresh', tokenRefresh);

app.use(verifyJWT);

app.use('/stock', manipulateInventory);

app.use('/order', placeOrder);

app.get('/', (req: Request, res: Response) => {
  res.send('Hello from TypeScript and Express!');
});



mongoose.connection.once('open', () => {
  console.log('Connected to MongoDataBase!');
  app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
  });
});