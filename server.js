const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const Employ = require('./models/Employ');// Use the correct path

const app = express();
const PORT = 3000;

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));
app.set('view engine', 'pug');
app.set('views', path.join(__dirname, 'views'));

// DB Connection
mongoose.connect('mongodb://localhost:27017/employ', {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => console.log('✅ MongoDB Connected'))
  .catch(err => console.log('❌ Connection Failed:', err));

// Routes
app.get('/', async (req, res) => {
  const Employe = await Employ.find();
  res.render('index', { Employe });
});

app.get('/new', (req, res) => {
  res.render('new');
});

app.post('/create', async (req, res) => {
  const data = {
    ...req.body,
    Eid: req.body.Eid && req.body.Eid.trim() !== '' && !isNaN(req.body.Eid) ? Number(req.body.Eid) : undefined,
    E_phone: req.body.E_phone && req.body.E_phone.trim() !== '' && !isNaN(req.body.E_phone) ? Number(req.body.E_phone) : undefined
  };
  await Employ.create(data);
  res.redirect('/');
});

app.get('/edit/:id', async (req, res) => {
  const employ = await Employ.findById(req.params.id);
  res.render('edit', { employ }); // Fixed variable name
});

app.post('/update/:id', async (req, res) => {
  const data = {
    ...req.body,
    Eid: req.body.Eid && req.body.Eid.trim() !== '' && !isNaN(req.body.Eid) ? Number(req.body.Eid) : undefined,
    E_phone: req.body.E_phone && req.body.E_phone.trim() !== '' && !isNaN(req.body.E_phone) ? Number(req.body.E_phone) : undefined
  };
  await Employ.findByIdAndUpdate(req.params.id, data);
  res.redirect('/');
});

app.get('/delete/:id', async (req, res) => {
  await Employ.findByIdAndDelete(req.params.id);
  res.redirect('/');
});

// Start server
app.listen(PORT, () => console.log(`🚀 Server running at http://localhost:${PORT}`));
