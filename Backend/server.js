import dotenv from 'dotenv'
import path from 'path'
dotenv.config({ path: path.resolve(process.cwd(), '.env') })
import productRoute from './routes/productRoutes.js'
import express from 'express'
import connectDB from './config/db.js'
import Product from './models/productModel.js'
import productRoutes from './routes/productRoutes.js';
import userRoutes from './routes/userRoutes.js'
import {notFound, errorHandler } from './middleware/errorHandling.js'
const PORT = process.env.PORT || 5000
connectDB()



const __dirname = path.resolve()
const app = express()

//Body Parser Middleware
app.use(express.json());
app.use(express.urlencoded({extended : true}));

app.use(express.static(path.join(__dirname, 'frontend', 'public')))

app.get('/', (req, res) => {
    res.send('API is running...')
});
app.use('/api/product',productRoute);
app.use('/api/users', userRoutes);

app.get('/api/products', async (req, res) => {
    const products = await Product.find({})
    res.json(products)
})

app.get('/api/products/:id', async (req, res) => {
    const product = await Product.findById(req.params.id)
    res.json(product)
})

app.use (notFound);
app.use (errorHandler);

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
})