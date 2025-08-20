const Shoe = require('../models/Shoe');
const { multipleMongooseToObject } = require('../../until/mongoose_until')

class SiteController {
    home(req, res, next){
        Shoe.find({})
            .then((shoes) => {
                res.render('home', {
                    shoes: multipleMongooseToObject(shoes),
                })
            })
            .catch(next)
    }
}

module.exports = new SiteController()