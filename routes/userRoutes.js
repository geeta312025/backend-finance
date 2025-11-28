const express=require('express');
const Router=express.Router();

const{ getAlluser,getAlluserbyId,insertUser,updateUser, deleteUser}=require('../controller/userController');

Router.get('/user',getAlluser);
Router.get('/:id',getAlluserbyId);
Router.post('/insert',insertUser);
Router.put('/update/:id', updateUser);
Router.delete('/delete/:id',deleteUser);


module.exports=Router;