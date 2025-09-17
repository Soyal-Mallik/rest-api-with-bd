const User = require('../models/user.model');
const { v4: uuidv4 } = require('uuid');

//GET ALL USER'S DATA
const getAllUsers = async(req, res)=>{
    try {
        const users = await User.find();
        res.status(200).send(users);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

//GET A PARTICULAR USER
const getOneUser = async(req, res)=>{
    try {
         const user = await User.findOne({_id : req.params.id});
         res.status(200).send(user);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

//CREATE USERS
const createUser = async (req, res)=>{
    try {
        const newUser = new User({
        //id: uuidv4(),
        name :req.body.name,
        age :Number(req.body.age)
    })
    await newUser.save();
    res.status(201).send(newUser);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

//UPDATE A PARTICULAR USER
const updateUser = async (req, res)=>{
    try {
        const user = await User.findOne({_id : req.params.id});
        user.name = req.body.name;
        user.age = Number (req.body.age);
        await user.save();
    res.status(200).send(user);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

//UELETE A PARTICULAR USER
const deleteUser = async (req, res)=>{
    try {
         await User.deleteOne({_id : req.params.id});
         res.status(200).send({message : "User is deleted"});
    } catch (error) {
        res.status(500).send(error.message);
    }
};

module.exports = { getAllUsers, getOneUser, createUser, updateUser, deleteUser };