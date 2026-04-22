require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const Lead = require('./models/Lead');

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
.then(() => console.log('MongoDB Connected'));

app.get('/leads', async (req, res) => {
  const leads = await Lead.find();
  res.json(leads);
});

app.post('/leads', async (req, res) => {
  const lead = await Lead.create(req.body);
  res.json(lead);
});

app.put('/leads/:id', async (req, res) => {
  const lead = await Lead.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(lead);
});

app.delete('/leads/:id', async (req, res) => {
  await Lead.findByIdAndDelete(req.params.id);
  res.json({ message: 'Deleted' });
});

app.listen(process.env.PORT, () =>
  console.log('Server Running on Port 5000')
);