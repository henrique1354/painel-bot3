require('dotenv').config(); // <--- ESTA LINHA DEVE SER A PRIMEIRA!

const express = require('express');
const session = require('express-session');
const passport = require('./auth'); // Agora, quando auth.js for carregado, process.env já terá os valores
const dashboardRoutes = require('./routes/dashboard');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000; // Boa prática: usar a porta das variáveis de ambiente

app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(session({
  secret: process.env.SESSION_SECRET || 'painel-do-bot', // Use uma variável de ambiente para o secret também!
  resave: false,
  saveUninitialized: false
}));

app.use(passport.initialize());
app.use(passport.session());

app.get('/', (req, res) => {
  res.render('index', { user: req.user });
});

app.get('/login', passport.authenticate('discord'));

app.get('/callback', passport.authenticate('discord', {
  failureRedirect: '/'
}), (req, res) => {
  res.redirect('/dashboard');
});

app.get('/logout', (req, res) => {
  req.logout(() => {
    res.redirect('/');
  });
});

app.use('/dashboard', dashboardRoutes);

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});