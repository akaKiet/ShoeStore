const Shoe = require('../models/Shoe');
const { mongooseToObject, multipleMongooseToObject } = require('../../until/mongoose_until');

class MeController {

    //[GET] /me/stored/shoes
    storedShoes(req, res, next) {
        Promise.all([Shoe.find({}), Shoe.countDocumentsDeleted()])
            .then(([shoes, deletedCount]) => 
                res.render('me/stored-shoes', {
                    deletedCount,
                    shoes: multipleMongooseToObject(shoes),
                })
            )
            .catch(next)
    }

    trashShoes(req, res, next) {
        Shoe.findDeleted({deletedAt: { $ne: null }})
        .then(shoes => {
            res.render('me/trash-shoes', {
                shoes: multipleMongooseToObject(shoes)
            })
        })
        .catch(next)
    }

}

module.exports = new MeController();