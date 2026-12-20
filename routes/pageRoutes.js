const express = require('express');
const router = express.Router();

const pageController = require('../controllers/pageController');
const contactController = require('../controllers/contactController');

router.get('/', pageController.showHome);
router.get('/about', pageController.showAbout);

router.get('/contact', contactController.showContactForm);
router.post('/contact', contactController.saveContactMessage);
router.get('/search', pageController.showSearch);
router.get('/item/:id', pageController.showItem);

module.exports = router;