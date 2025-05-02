// routes/paymentRoutes.js
const express = require('express');
const router = express.Router();
const Payment = require('../models/Payment'); // chemin vers votre modèle

router.get('/', async (req, res) => {
  try {
    const payments = await Payment.find()
      .populate('user', 'name email') // Assurez-vous que le modèle User a name/email
      .sort({ transactionDate: -1 });

    res.json(payments);
  } catch (error) {
    res.status(500).json({ error: 'Erreur serveur' });
  }
});

module.exports = router;
