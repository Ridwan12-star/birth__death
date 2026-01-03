const express = require('express');
const router = express.Router();
const Record = require('../models/Record');
const User = require('../models/User');

// Middleware to verify token (Basic implementation)
const verifyToken = (req, res, next) => {
    const token = req.header('Authorization'); // Format: "Bearer token"
    if (!token) return res.status(401).json({ error: 'Access denied' });

    try {
        const jwt = require('jsonwebtoken');
        const verified = jwt.verify(token.split(" ")[1], process.env.JWT_SECRET);
        req.user = verified;
        next();
    } catch (err) {
        res.status(400).json({ error: 'Invalid token' });
    }
};

// Create Record (Hospital only)
router.post('/', verifyToken, async (req, res) => {
    if (req.user.role !== 'hospital') return res.status(403).json({ error: 'Access denied' });

    const { type, details } = req.body;
    try {
        const newRecord = new Record({
            type,
            details,
            submittedBy: req.user.id
        });
        await newRecord.save();
        res.status(201).json(newRecord);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Get Records
router.get('/', verifyToken, async (req, res) => {
    try {
        let records;
        if (req.user.role === 'admin') {
            records = await Record.find().populate('submittedBy', 'username hospitalName');
        } else {
            records = await Record.find({ submittedBy: req.user.id });
        }
        res.json(records);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Update Status (Admin only)
router.put('/:id/status', verifyToken, async (req, res) => {
    if (req.user.role !== 'admin') return res.status(403).json({ error: 'Access denied' });

    const { status, rejectionReason } = req.body;
    try {
        const updatedRecord = await Record.findByIdAndUpdate(
            req.params.id,
            { status, rejectionReason },
            { new: true }
        );
        res.json(updatedRecord);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
