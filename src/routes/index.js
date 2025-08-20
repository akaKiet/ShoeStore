const siteRouter = require('./site')
const shoesRouter = require('./shoes')
const meRouter = require('./me')

function route(app) {

    app.use('/me', meRouter)
    app.use('/shoes', shoesRouter)
    app.use('/', siteRouter)
}



module.exports = route;