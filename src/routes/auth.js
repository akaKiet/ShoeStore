const express = require('express');
const router = express.Router();
const authController = require('../app/controllers/AuthController');

// Đăng ký
router.get('/register', authController.registerPage);
router.post('/register', authController.register);

// Đăng nhập
router.get('/login', authController.loginPage);
router.post('/login', authController.login);

// Đăng xuất
router.get('/logout', authController.logout);

module.exports = router;
