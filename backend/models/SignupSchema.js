const mdb=require('mongoose');

const SignupSchema=mdb.Schema({
    userName:String,
    email:String,
    password:String,
    userType:String
})

const user_Schema=mdb.model("Signup",SignupSchema)
module.exports = user_Schema