// const router = require('express').Router();
// const { get, post, put, destroy } = require('../controllers/user');
// router.get('/', get);
// router.post('/', post);
// router.put('/:id', put);
// router.delete('/:id', destroy);
// module.exports = router;

router.post('/', controller.create);
router.get('/', controller.findAll);
router.get('/:id', controller.findOne);
router.put('/:id', controller.update);
router.delete('/:id', controller.remove);