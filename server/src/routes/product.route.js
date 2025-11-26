import { Router } from 'express'
import multer from 'multer'
import jwt from 'jsonwebtoken'
import { Product } from '../models/product.model.js'
const router = Router()
const JWT_SECRET = 'mysecretkey'
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, 'uploads/')
    },
    filename: function (req, file, cb) {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9)
        cb(null, uniqueSuffix + '-' + file.originalname)
    }
})
const upload = multer({ storage })
const verifyAdmin = (req, res, next) => {
    try {
        const authHeader = req.headers.authorization
        if (!authHeader) return res.status(401).json({ success: false, message: 'No token' })
        const token = authHeader.split(' ')[1]
        const decoded = jwt.verify(token, JWT_SECRET)
        if (!decoded.isAdmin) return res.status(403).json({
            success: false,
            message: 'Not an admin'
        })
        next()
    } catch (err) {
        return res.status(401).json({ success: false, message: 'Invalid token' })
    }
}
// POST /api/products/add (admin only)
router.post('/add', verifyAdmin, upload.single('image'), async (req, res) => {
    try {
        const { name, description, price } = req.body
        if (!name || !description || !price) {
            return res.status(400).json({ success: false, message: 'All fields required' })
        }
        const newProduct = new Product({
            name,
            description,
            price,
            image: req.file ? req.file.filename : null
        })
        await newProduct.save()
        res.status(201).json({
            success: true, message: 'Product added successfully', product: newProduct
        })
    } catch (error) {
        console.error(error)
        res.status(500).json({ success: false, message: 'Server error' })
    }
})
// GET /api/products
router.get('/', async (req, res) => {
    try {
        const products = await Product.find().sort({ createdAt: -1 })
        res.json({ success: true, products })
    } catch (error) {
        console.error(error)
        res.status(500).json({ success: false, message: 'Server error' })
    }
})
export default router