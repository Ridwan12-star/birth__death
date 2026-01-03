const mongoose = require('mongoose');

const RecordSchema = new mongoose.Schema({
    type: {
        type: String,
        enum: ['birth', 'death'],
        required: true
    },
    details: {
        name: { type: String, required: true },
        date: { type: Date, required: true },
        place: { type: String, required: true },
        fatherName: String,
        motherName: String,
        address: String,
        // Add more fields as needed
    },
    status: {
        type: String,
        enum: ['pending', 'approved', 'rejected'],
        default: 'pending'
    },
    rejectionReason: {
        type: String
    },
    submittedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    }
}, { timestamps: true });

module.exports = mongoose.model('Record', RecordSchema);
