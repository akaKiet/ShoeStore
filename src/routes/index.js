const siteRouter = require('./site')
const shoesRouter = require('./shoes')
const meRouter = require('./me')
const authRouter = require('./auth');

function route(app) {


    app.use('/me', meRouter)
    app.use('/shoes', shoesRouter)
    app.use('/', siteRouter)
    app.use('/auth', authRouter);
}



module.exports = route;