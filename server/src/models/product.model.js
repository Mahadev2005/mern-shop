import mongoose from 'mongoose'
const productSchema = new mongoose.Schema({
    name: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: Number, required: true },
    image: { type: String }, 
    createdAt: { type: Date, default: Date.now }
})
export const Product = mongoose.model('Product', productSchema)