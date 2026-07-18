import 'dotenv/config'; 
import express from 'express';
import { connectDB } from './config/db';
import productRoutes from './routes/product.routes';

const app = express();
const PORT = 3000;

app.use(express.json());

connectDB();

app.use('/api/products', productRoutes);

app.listen(PORT, () => {
    console.log(`სერვერი მუშაობს პორტზე: http://localhost:${PORT}`);
});