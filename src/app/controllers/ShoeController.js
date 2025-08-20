const Shoe = require('../models/Shoe');
const { mongooseToObject } = require('../../until/mongoose_until');

class ShoeController {

    //[GET] /shoes/:slug
    show(req, res, next) {
        Shoe.findOne({ slug: req.params.slug})
            .then((shoe) => {
                res.render('shoes/show', {
                    shoe: mongooseToObject(shoe),
                })
            })
            .catch(next)
    }

    //[GET] /shoes/create
    create(req, res, next) {
        res.render('shoes/create')
    }

    //[POST] /shoes/store
    store(req, res, next) {
        const formData = req.body
        const shoe = new Shoe(formData)
        shoe.save()
            .then(() => res.redirect('/'))
            .catch((error) => {
                console.error('Lỗi khi thêm sản phẩm:', error);
                res.status(500).send('Đã xảy ra lỗi khi thêm sản phẩm.');
            })
    }

    //[GET] /shoes/:id/edit
    edit(req, res, next) {
        Shoe.findById(req.params.id)
            .then(shoe => res.render('shoes/edit', {
                shoe: mongooseToObject(shoe)
            }))
            .catch(next)
    }

    //[PUT] /shoes/:id
    update(req, res, next) {
        Shoe.updateOne({ _id:req.params.id }, req.body)
            .then(() => res.redirect('/me/stored/shoes'))
            .catch(next)
    }

    //[DELETE] /shoes/:id
    destroy(req, res, next) {
        Shoe.delete({ _id:req.params.id })
            .then(() => res.redirect('/me/stored/shoes'))
            .catch(next)
    }

    forceDestroy(req, res, next) {
        Shoe.deleteOne({ _id:req.params.id })
            .then(() => res.redirect('/me/stored/shoes'))
            .catch(next)
    }

    //[PATCH] /shoes/:id/restore
    restore(req, res, next) {
        Shoe.restore({ _id:req.params.id })
            .then(() => res.redirect('/me/trash/shoes'))
            .catch(next)
    }
}

module.exports = new ShoeController();