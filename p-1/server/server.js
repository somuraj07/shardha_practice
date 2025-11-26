import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import router from './routes/todoRoutes.js';
dotenv.config();

const app = express();
app.use(express.json());
app.use(cors());

app.use("api/todos",router);
app.use((err, req, res, next) => {
    res.status(500).json({ message: err.message });
});
mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
    .then(() => app.listen(process.env.PORT, () => console.log(`Server running on port ${process.env.PORT}`)))
    .catch(err => console.log(err));
