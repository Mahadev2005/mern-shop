import { Router } from 'express'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { User } from '../models/user.model.js'
const router = Router()
const JWT_SECRET = 'mysecretkey'
router.post('/register', async (req, res) => {
    try {
        const { name, email, password } = req.body
        if (!name || !email || !password) {
            return res.status(400).json({
                success: false, message: 'All fields required'
            })
        }
        const existingUser = await User.findOne({ email })
        if (existingUser) return res.status(400).json({
            success: false, message:
                'Email already registered'
        })
        const hashedPassword = await bcrypt.hash(password, 10)
        const newUser = new User({ name, email, password: hashedPassword })
        await newUser.save()
        res.status(201).json({
            success: true, message: 'User registered successfully'
        })
    } catch (error) {
        res.status(500).json({ success: false, message: 'Server error' })
    }
})
// Login
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body
        const user = await User.findOne({ email })
        if (!user) return res.status(400).json({
            success: false, message: 'Invalid email or password'
        })
        const isMatch = await bcrypt.compare(password, user.password)
        if (!isMatch) return res.status(400).json({
            success: false, message:
                'Invalid email or password'
        })
        const token = jwt.sign({ id: user._id }, JWT_SECRET, { expiresIn: '1h' })
        res.json({
            success: true, token, user: {
                name: user.name, email:
                    user.email
            }
        })
    } catch (error) {
        res.status(500).json({ success: false, message: 'Server error' })
    }
})
// Admin Login
router.post('/admin-login', async (req, res) => {
    try {
        const { email, password } = req.body
        const admin = await User.findOne({ email, isAdmin: true })
        if (!admin) return res.status(400).json({
            success: false, message: 'Not an admin account'
        })
        const isMatch = await bcrypt.compare(password, admin.password)
        if (!isMatch) return res.status(400).json({
            success: false, message:
                'Invalid password'
        })
        const token = jwt.sign({ id: admin._id, isAdmin: true }, JWT_SECRET, {
            expiresIn: '2h'
        })
        res.json({
            success: true, token, user: {
                name: admin.name, email:
                    admin.email, isAdmin: true
            }
        })
    } catch (error) {
        res.status(500).json({ success: false, message: 'Server error' })
    }
})
// Get profile (protected route)
router.get('/profile', async (req, res) => {
    try {
        const authHeader = req.headers.authorization
        if (!authHeader) return res.status(401).json({
            success: false, message: 'No token'
        })
        const token = authHeader.split(' ')[1]
        const decoded = jwt.verify(token, JWT_SECRET)
        const user = await User.findById(decoded.id).select('-password')
        res.json({ success: true, user })
    } catch (error) {
        res.status(401).json({
            success: false, message: 'Invalid or expired token'
        })
    }
})

// Admin Profile (Protected)
router.get('/admin-profile', async (req, res) => {
    try {
        const authHeader = req.headers.authorization
        if (!authHeader) return res.status(401).json({
            success: false, message: 'No token'
        })
        const token = authHeader.split(' ')[1]
        const decoded = jwt.verify(token, JWT_SECRET)
        if (!decoded.isAdmin) {
            return res.status(403).json({
                success: false, message: 'Access denied - Admin only'
            })
        }
        const admin = await User.findById(decoded.id).select('-password')
        res.json({ success: true, admin })
    } catch (error) {
        res.status(401).json({
            success: false, message: 'Invalid or expired token'
        })
    }
})
export default router