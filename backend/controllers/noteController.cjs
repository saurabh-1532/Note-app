
const Note = require('../models/noteModel.cjs');

// Get all notes for logged-in user
getNotes = async (req, res) => {
    try {
        const notes = await Note.find({ userId: req.user });
        if (!notes.length) return res.status(404).json({ message: "No notes found" });
        res.json(notes);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Add a new note
addNote = async (req, res) => {
    try {
       
        const { title, content, fontType } = req.body; // Extract font from request
        const note = await Note.create({
            title,
            content,
            fontType, // Save font type
            userId: req.user
        });

        res.status(201).json(note);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};


// Delete a note (if owned by user)
deleteNote = async (req, res) => {
    try {
        const note = await Note.findOneAndDelete({ _id: req.params.id, userId: req.user });
        if (!note) return res.status(404).json({ message: "Note not found" });
        res.json({ message: "Note deleted" });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

toggleFavorite = async (req, res) => {
    try {
        const note = await Note.findOne({ _id: req.params.id, userId: req.user });
        if (!note) return res.status(404).json({ message: "Note not found" });

        note.favorite = !note.favorite; // toggle
        await note.save();

        res.json({ message: "Favorite status updated", favorite: note.favorite });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Get all favorite notes
getFavoriteNotes = async (req, res) => {
    try {
        const notes = await Note.find({ userId: req.user, favorite: true });
        if (!notes.length) return res.status(404).json({ message: "No favorite notes found" });
        res.json(notes);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};


module.exports = { getNotes, addNote, deleteNote,toggleFavorite,getFavoriteNotes };
