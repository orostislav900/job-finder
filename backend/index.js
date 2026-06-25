const express = require('express');
const cors = require('cors');
require('dotenv').config();

const vacancyRoutes = require('./routes/vacancyRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.use('/api', vacancyRoutes);

app.get('/', (req, res) => {
  res.json({ message: 'HelpAIVacancy API работает!' });
});

app.listen(PORT, () => {
  console.log(`Сервер запущен на порту ${PORT}`);
});