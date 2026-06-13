const UserService = require("../services/UserService");
const jwtUtil = require("../utils/jwt");

const registerUser = async (req, res) => {

    try {

        const user = await UserService.registerUser(req.body);

        res.status(201).json(user);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

const getUsers = async (req, res) => {

    try {

        const users = await UserService.getUsers();

        res.json(users);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

const loginUser = async (req, res) => {

    try {

        const user = await UserService.loginUser(
            req.body.email,
            req.body.password
        );

        if (!user) {

            return res.status(401).json({
                message: "Invalid Email or Password"
            });

        }

        const token = jwtUtil.generateToken(user);

        res.json({

            message: "Login Successful",

            token: token,

            user: {

                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role

            }

        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

module.exports = {

    registerUser,
    getUsers,
    loginUser

};