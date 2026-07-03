const express = require('express');
const app = express();
const port = process.env.PORT || 8080;
const contactsRoutes = require('./routes/contacts');

app.use(express.json());

app.get('/', (req, res) => {
  res.send('Contacts API is running');
});

app.use('/contacts', contactsRoutes);

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});