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

// POST create a new contact
router.post('/', async (req, res) => {
  const db = await connectDB();
  const newContact = {
    firstName: req.body.firstName,
    lastName: req.body.lastName,
    email: req.body.email,
    favoriteColor: req.body.favoriteColor,
    birthday: req.body.birthday
  };
  const result = await db.collection('contacts').insertOne(newContact);
  res.status(201).json({ id: result.insertedId });
});

// PUT update a contact
router.put('/:id', async (req, res) => {
  const db = await connectDB();
  const updatedContact = {
    firstName: req.body.firstName,
    lastName: req.body.lastName,
    email: req.body.email,
    favoriteColor: req.body.favoriteColor,
    birthday: req.body.birthday
  };
  const result = await db.collection('contacts').updateOne(
    { _id: new ObjectId(req.params.id) },
    { $set: updatedContact }
  );
  res.status(204).send();
});

// DELETE a contact
router.delete('/:id', async (req, res) => {
  const db = await connectDB();
  const result = await db.collection('contacts').deleteOne({ _id: new ObjectId(req.params.id) });
  res.status(204).send();
});

module.exports = router;