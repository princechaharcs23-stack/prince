const express = require('express');
const mongoose = require('mongoose');

const app = express();

app.use(express.json());
app.use(express.static('public'));

mongoose.connect('mongodb://127.0.0.1:27017/bookDB')
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

const bookRoutes = require('./routes/books');
app.use('/api/books', bookRoutes);

app.listen(3000, () => console.log("Server running on port 3000"));
