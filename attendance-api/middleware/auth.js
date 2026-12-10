const jwt = require("jsonwebtoken");

const auth = (req, res, next) => {
    const token = req.headers.authorization;

    if (!token) {
        return res.status(401).json({
            message: "Access denied. No token provided"
        });
    }

    try {
        const decoded = jwt.verify(
            token.replace(/^Bearer\s+/i, ""),
            process.env.JWT_SECRET
        );

        req.facultyId = decoded.id;
        next();

    } catch (error) {
        res.status(401).json({
            message: "Invalid or expired token"
        });
    }
};

module.exports = auth;