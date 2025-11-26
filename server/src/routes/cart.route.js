import { Router } from 'express'
import jwt from 'jsonwebtoken'
import { Cart } from '../models/cart.model.js'
import { Product } from '../models/product.model.js'
const router = Router()
1
const JWT_SECRET = 'mysecretkey'
// Middleware: Verify logged user
const verifyUser = (req, res, next) => {
    try {
        const authHeader = req.headers.authorization
        if (!authHeader) return res.status(401).json({
            success: false, message: 'No token'
        })
        const token = authHeader.split(' ')[1]
        const decoded = jwt.verify(token, JWT_SECRET)
        req.userId = decoded.id
        next()
    } catch (err) {
        res.status(401).json({ success: false, message: 'Invalid token' })
    }
}
// POST /api/cart/add
router.post('/add', verifyUser, async (req, res) => {
    try {
        const { productId } = req.body
        let cartItem = await Cart.findOne({ userId: req.userId, productId })
        if (cartItem) {
            cartItem.quantity += 1
            await cartItem.save()
        } else {
            cartItem = new Cart({ userId: req.userId, productId, quantity: 1 })
            await cartItem.save()
        }
        res.json({ success: true, message: 'Product added to cart' })
    } catch (error) {
        res.status(500).json({ success: false, message: 'Server error' })
    }
})
// GET /api/cart
router.get('/', verifyUser, async (req, res) => {
    try {
        const items = await Cart.find({ userId: req.userId }).populate('productId')
        res.json({ success: true, items })
    } catch (error) {
        res.status(500).json({ success: false, message: 'Server error' })
    }
})
// PUT /api/cart/:id (update quantity)
router.put('/:id', verifyUser, async (req, res) => {
    try {
        const { quantity } = req.body
        const updated = await Cart.findByIdAndUpdate(req.params.id, { quantity }, {
            new: true
        })
        res.json({ success: true, updated })
    } catch (error) {
        res.status(500).json({ success: false, message: 'Server error' })
    }
})
// DELETE /api/cart/:id
router.delete('/:id', verifyUser, async (req, res) => {
    try {
        await Cart.findByIdAndDelete(req.params.id)
        res.json({ success: true, message: 'Item removed' })
    } catch (error) {
        res.status(500).json({ success: false, message: 'Server error' })
    }
})
export default router