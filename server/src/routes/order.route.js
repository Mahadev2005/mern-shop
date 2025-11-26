import { Router } from 'express'
import jwt from 'jsonwebtoken'
import { Cart } from '../models/cart.model.js'
import { Product } from '../models/product.model.js'

import { Order } from '../models/order.model.js'
const router = Router()
const JWT_SECRET = 'mysecretkey'
// Middleware to verify user
const verifyUser = (req, res, next) => {
    try {
        const authHeader = req.headers.authorization
        if (!authHeader) return res.status(401).json({ success: false, message: 'No token' })
        const token = authHeader.split(' ')[1]
        const decoded = jwt.verify(token, JWT_SECRET)
        req.userId = decoded.id
        next()
    } catch (err) {
        res.status(401).json({ success: false, message: 'Invalid token' })
    }
}
// POST /api/orders/checkout
router.post('/checkout', verifyUser, async (req, res) => {
    try {
        const cartItems = await Cart.find({
            userId:
                req.userId
        }).populate('productId')
        if (!cartItems.length) {
            return res.status(400).json({ success: false, message: 'Cart is empty' })
        }
        // Calculate total
        let totalAmount = 0
        const orderItems = cartItems.map((item) => {
            totalAmount += item.productId.price * item.quantity
            return {
                productId: item.productId._id,
                quantity: item.quantity
            }
        })
        // Create order
        const newOrder = new Order({
            userId: req.userId,
            items: orderItems,
            totalAmount
        })
        2
        await newOrder.save()
        // Clear user's cart
        await Cart.deleteMany({ userId: req.userId })
        res.status(201).json({
            success: true, message: 'Order placed successfully',
            order: newOrder
        })
    } catch (error) {
        console.error(error)
        res.status(500).json({ success: false, message: 'Server error' })
    }
})
// GET /api/orders/my - Get logged-in user's orders
router.get('/my', verifyUser, async (req, res) => {
    try {
        const orders = await Order.find({ userId: req.userId })
            .sort({ createdAt: -1 })
            .populate('items.productId')
        res.json({ success: true, orders })
    } catch (error) {
        console.error(error)
        res.status(500).json({ success: false, message: 'Server error' })
    }
})
export default router