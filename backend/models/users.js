const mongoose = require('mongoose')

const UsersSchema = new mongoose.Schema({
    name: String,
    email: String,
    age: Number,
    password: Number,
    Cpassword: Number
})

const UsersModel = mongoose.model("Product",UsersSchema)
module.exports = UsersModel;