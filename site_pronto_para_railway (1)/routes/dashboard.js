const express = require('express');
const fs = require('fs');
const config = require('../database/config.json');
const router = express.Router();

router.get('/', (req, res) => {
  if (!req.isAuthenticated()) return res.redirect('/login');
  res.render('dashboard', { user: req.user, config });
});

router.post('/save', (req, res) => {
  const newConfig = {
    prefix: req.body.prefix,
    mensagem_boas_vindas: req.body.mensagem_boas_vindas,
    mensagem_levelup: req.body.mensagem_levelup,
    multiplicador_xp: parseFloat(req.body.multiplicador_xp)
  };
  fs.writeFileSync('./database/config.json', JSON.stringify(newConfig, null, 2));
  res.redirect('/dashboard');
});

module.exports = router;