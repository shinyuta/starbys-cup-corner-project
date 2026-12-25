const router = require('express').Router();
const emailRoute = require('./emailRoute');
const userRoutes = require('./userRoute');
const cupRoutes = require('./cupRoute');

router.use('/users', userRoutes);
router.use('/cups', cupRoutes);
router.use('/emailRoute', emailRoute);

module.exports = router;
