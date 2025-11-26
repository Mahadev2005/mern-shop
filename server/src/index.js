import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import { connectDB } from './config/db.js'
import healthRouter from './routes/health.route.js'
import contactRouter from './routes/contact.route.js'
import authRouter from './routes/auth.route.js'
import productRouter from './routes/product.route.js'
import cartRouter from './routes/cart.route.js'
import orderRouter from './routes/order.route.js'

dotenv.config()
connectDB()

const app = express()
app.use(cors())
app.use(express.json())
app.use('/api', healthRouter)
app.use('/api', contactRouter)
app.use('/api/auth', authRouter)
app.use('/api/products', productRouter)
app.use('/uploads', express.static('uploads'))
app.use('/api/cart', cartRouter)
app.use('/api/orders', orderRouter)

const PORT = process.env.PORT || 5000
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`)
})
