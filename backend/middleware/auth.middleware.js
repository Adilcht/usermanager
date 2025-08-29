const jwt = require('jsonwebtoken');
const User = require('../models/user.model');

const getTokenFromHeader = (req) => {
    const auth = req.headers['authorization'] || req.headers['Authorization'];
    if (!auth) return null;
    return auth.startsWith('Bearer ') ? auth.slice(7) : auth;
};

const authMiddleware = async (req, res, next) => {
    const token = getTokenFromHeader(req);

    if (!token) {
        return res.status(401).json({ message: 'Authentication required' });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key');
        // Get fresh user data from database
        const user = await User.findById(decoded.userId).select('-password');
        if (!user) {
            return res.status(401).json({ message: 'User not found' });
        }
        req.user = user;
        next();
    } catch (error) {
        res.status(401).json({ message: 'Invalid token' });
    }
};

const adminMiddleware = (req, res, next) => {
    // requires authMiddleware to run before
    if (!req.user) return res.status(401).json({ message: 'Authentication required' });
    if (!req.user.isAdmin) {
        return res.status(403).json({ message: 'Admin access required' });
    }
    next();
};

module.exports = { authMiddleware, adminMiddleware };
