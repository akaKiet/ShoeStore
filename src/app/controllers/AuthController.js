const bcrypt = require('bcrypt');
const User = require('../models/User');

class AuthController {
    // [GET] /auth/register
    registerPage(req, res) {
        res.render('auth/register');
    }

    // [POST] /auth/register
    async register(req, res) {
        const { username, email, password } = req.body;

        try {
            const hashedPassword = await bcrypt.hash(password, 10);
            const newUser = new User({ username, email, password: hashedPassword });
            await newUser.save();

            res.redirect('/auth/login');
        } catch (error) {
            res.send('Lỗi đăng ký: ' + error.message);
        }
    }

    // [GET] /auth/login
    loginPage(req, res) {
        res.render('auth/login');
    }

    // [POST] /auth/login
    async login(req, res) {
        const { email, password } = req.body;

        try {
            const user = await User.findOne({ email });
            if (!user) return res.send('Email không tồn tại');

            const match = await bcrypt.compare(password, user.password);
            if (!match) return res.send('Sai mật khẩu');

            req.session.userId = user._id;
            req.session.username = user.username;

            res.redirect('/');
        } catch (error) {
            res.send('Lỗi đăng nhập: ' + error.message);
        }
    }

    // [GET] /auth/logout
    logout(req, res) {
        req.session.destroy(() => {
            res.redirect('/');
        });
    }
}

module.exports = new AuthController();
