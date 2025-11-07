const express = require('express');

const Router = express.Router();

const {getAllUsers,insertUser,getuserbyId,updatetUser,deleteUser}= require('../controller/userController');

Router.get('/user', getAllUsers);

Router.get('/user/:id', getuserbyId);

Router.post('/insert', insertUser);

Router.put('/edituser/:id', updatetUser);

Router.delete('/deleteUser/:id', deleteUser);



module.exports= Router;