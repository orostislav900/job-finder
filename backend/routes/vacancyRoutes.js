const express = require('express');
const router = express.Router();
const { searchVacancies, getVacancyById, getAreas } = require('../controllers/vacancyController');

router.get('/vacancies', searchVacancies);
router.get('/vacancies/:id', getVacancyById);
router.get('/areas', getAreas);

module.exports = router;