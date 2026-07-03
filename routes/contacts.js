const express = require('express');
const router = express.Router();
const connectDB = require('../db');
const { ObjectId } = require('mongodb');

// GET all contacts
router.get('/', async (req, res) => {
  const db = await connectDB();
  const contacts = await db.collection('contacts').find().toArray();
  res.status(200).json(contacts);
});

// GET single contact by id
router.get('/:id', async (req, res) => {
  const db = await connectDB();
  const contact = await db.collection('contacts').findOne({ _id: new ObjectId(req.params.id) });
  res.status(200).json(contact);
});

module.exports = router;