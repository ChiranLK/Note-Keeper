const express = require('express');
const router = express.Router();
const verifyToken = require('../middleware/verifyToken');
const Note = require('../models/Note');

// GET all notes of logged-in user
router.get('/', verifyToken, async (req, res) => {
  const userId = req.user.userId;

  try {
    const notes = await Note.find({ userId }).sort({ createdAt: -1 });
    res.json(notes);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch notes' });
  }
});

// Create a note
router.post('/', verifyToken, async (req, res) => {
  const { title, content } = req.body;
  const userId = req.user.userId;

  try {
    const note = new Note({ title, content, userId });
    await note.save();
    res.status(201).json(note);
  } catch (err) {
    res.status(500).json({ error: 'Failed to create note' });
  }
});

// Update a note
router.put('/:id', verifyToken, async (req, res) => {
  const { title, content } = req.body;
  const userId = req.user.userId;

  try {
    const note = await Note.findOneAndUpdate(
      { _id: req.params.id, userId },
      { title, content },
      { new: true }
    );

    if (!note) return res.status(404).json({ error: 'Note not found' });

    res.json(note);
  } catch (err) {
    res.status(500).json({ error: 'Failed to update note' });
  }
});
// Update a note by ID
router.put('/:id', verifyToken, async (req, res) => {
  const { title, content } = req.body;
  const userId = req.user.userId;
  const noteId = req.params.id;

  try {
    const note = await Note.findOneAndUpdate(
      { _id: noteId, userId },
      { title, content },
      { new: true } // returns the updated note
    );

    if (!note) return res.status(404).json({ error: 'Note not found' });

    res.json(note);
  } catch (err) {
    res.status(500).json({ error: 'Failed to update note' });
  }
});

// Delete a note
router.delete('/:id', verifyToken, async (req, res) => {
  const userId = req.user.userId;

  try {
    const note = await Note.findOneAndDelete({ _id: req.params.id, userId });

    if (!note) return res.status(404).json({ error: 'Note not found' });

    res.json({ message: 'Note deleted' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete note' });
  }
});

module.exports = router;
