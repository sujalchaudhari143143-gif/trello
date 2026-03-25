const jwt = require("jsonwebtoken");
const dotenv = require("dotenv");
dotenv.config();
const JWT_SECRETE = process.env.JWT_SECRETE;


// this middleware is for all the authenticated routes
function auth(req, res, next) {
    const token = req.headers.token;

    try {
        const data = jwt.verify(token, JWT_SECRETE);

        req.userId = data.id;

        next();

    } catch (error) {
        res.status(403).json({ Message : "invalid token"});
    }
}

module.exports = {
    auth
}