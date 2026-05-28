import express from 'express';
import { connect } from 'mongoose';
import cors from 'cors';
import { config } from 'dotenv';

import authRoutes from '../routes/authRoutes.js';
import packageRoutes from '../routes/packageRoutes.js';
config();

const app = express();

app.use(cors());
app.use(express.json());

connect(process.env.MONGO_URI, {
    serverSelectionTimeoutMS: 10000
})
.then(() => console.log('MongoDB Connected'))
.catch(err => {
    console.log("MongoDB Error:");
    console.log(err.message);
});

app.use('/api/auth', authRoutes);
app.use('/api/package', packageRoutes);
app.get('/', (req, res) => {
    res.send('Simple Routes API Running');
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on ${PORT}`);
});