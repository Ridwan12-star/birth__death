const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    role: {
        type: String,
        enum: ['admin', 'hospital'],
        required: true
    },
    hospitalName: {
        type: String,
        required: function () { return this.role === 'hospital'; }
    }
}, { timestamps: true });

module.exports = mongoose.model('User', UserSchema);
