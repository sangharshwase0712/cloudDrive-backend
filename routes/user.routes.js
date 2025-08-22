const express = require('express');
const router = express.Router();

const {registerUser, loginUser, addUser,getUsers, currentUser} = require('../controller/userController')

router.post('/register', registerUser)
router.post('/login', loginUser)
router.post('/add-user', addUser)

router.get('/get-users', getUsers)
router.get("/profile/:id",currentUser)

module.exports = router;