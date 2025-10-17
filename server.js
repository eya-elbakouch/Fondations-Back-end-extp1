const express = require('express');
const app = express();
const port = 3000;
app.use(express.json());
app.get('/', (req, res) => {
  res.send('Bienvenue sur mon serveur Express ');
});
app.get('/about', (req, res) => {
  res.send('À propos : Ceci est un petit serveur Node.js avec Express.');
});
app.get('/api/users', (req, res) => {
  const users = [
    { id: 1, name: 'Eya', email: 'eya@example.com' },
    { id: 2, name: 'Ali', email: 'ali@example.com' },
    { id: 3, name: 'Sara', email: 'sara@example.com' },
  ];
  res.json(users);
});
app.post('/contact', (req, res) => {
  const { email, message } = req.body;
  if (!email || !message) {
    return res.status(400).json({ error: 'Email et message sont requis.' });
  }

  res.json({
    message: `Message reçu de ${email}`,
    contenu: message,
  });
});

app.listen(port, () => {
  console.log(`Serveur en cours sur http://localhost:${port}`);
});
