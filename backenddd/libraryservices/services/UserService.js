const User = require("../models/UserModel");

const registerUser = async (userData) => {
    return await User.create(userData);
};

const getUsers = async () => {
    return await User.find();
};

const loginUser = async (email, password) => {

    return await User.findOne({
        email: email,
        password: password
    });

};

module.exports = {

    registerUser,
    getUsers,
    loginUser

};