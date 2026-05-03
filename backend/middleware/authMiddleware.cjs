
const jwt = require("jsonwebtoken");

// It's okay to hardcode this during development, but use process.env.JWT_SECRET in production
const jwtSecret = 'yourSuperSecretJwtKey';

const authMiddleware = (req, res, next) => {
    const token = req.header("Authorization")?.replace("Bearer ", "");

    // ✅ Typo fixed: ststus → status
    if (!token) return res.status(401).json({ message: "No token, authorization denied" });

    try {
        const decoded = jwt.verify(token, jwtSecret);

        // ✅ Typo fixed: decodeed → decoded, decode → decoded
        req.user = decoded.id; // Assuming you stored { id: user._id } in the token
        next();
    } catch (err) {
        // ✅ Typo fixed: vali → valid
        res.status(401).json({ message: "Token is not valid" });
    }
};

module.exports = authMiddleware;
