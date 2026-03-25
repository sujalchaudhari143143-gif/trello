const { z } = require("zod");
const bcrypt = require("bcrypt");
const { userModel } = require("../db");
const dotenv = require("dotenv");
dotenv.config();
const JWT_SECRETE = process.env.JWT_SECRETE;
const jwt = require("jsonwebtoken");

async function signup(req, res) {
    const { username, password } = req.body;

    // input validations
    const data = z.object({
        username : z.string().min(3).max(100),
        password : z.string().min(3).max(100)
    });

    const parsedData = data.safeParse(req.body);

    if (!parsedData.success) {
        const errorMessage = parsedData.error.issues[0].message
        res.status(403).json({ Message : errorMessage });
        return;
    };

    try {
        
        const hashedPassword = await bcrypt.hash(password, 5);

        // if db is stole then my user password should not be display to the hacker
        await userModel.create({
            username : username,
            password : hashedPassword
        });

        res.status(200).json({ Message : "you are sign up"});

    } catch (error) {
        res.status(403).json({ Message : "the User is Already exist in our DataBase"});
    }


};

async function signin(req, res) {
    const { username, password } = req.body;

    const user = await userModel.findOne({
        username : username
    });

    if (!user) {
        res.status(403).json({ Message : "the user is not exist in our db, please sign up"});
        return;
    }

    const hashedPassword = user.password;

    const passwordMatch = await bcrypt.compare(password, hashedPassword);

    if (!passwordMatch) {
        res.status(403).json({ Message : "Password is Incorrect"});
    }

    const token = jwt.sign({
        id : user._id
    }, JWT_SECRETE);

    res.status(200).json({ token : token });

};

module.exports = {
    signup,
    signin
}