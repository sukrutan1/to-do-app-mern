import Note from "../models/Note.js";

export async function getAllNotes(req, res) {
  try {
    const notes = await Note.find().sort({ createdAt: -1 });
    res.status(200).json({ notes });
  } catch (error) {
    console.log("Error in getAllNotes", error);
    res.status(500).json({ message: "Error in getAllNotes!!" });
  }
}

export async function getNoteById(req, res) {
  try {
    const noteById = await Note.findById(req.params.id);
    if (!noteById) {
      return res.status(404).json({ message: "Note not found" });
    }
    res.status(200).json(noteById);
  } catch (error) {
    console.log("Error in getNoteById!!");
    res.status(500).json({ message: "Error in getNoteById!!" });
  }
}

export async function createNote(req, res) {
  try {
    const { title, content } = req.body;
    const newNote = Note({ title, content });
    const savedNewNote = await newNote.save();
    res.status(201).json(savedNewNote);
  } catch (error) {
    console.log("Error in createNote!!");
    res.status(500).json({ message: "Error in getAllNotes!!" });
  }
}

export async function updateNote(req, res) {
  try {
    const { title, content } = req.body;
    const updatedNote = await Note.findByIdAndUpdate(
      req.params.id,
      {
        title,
        content,
      },
      { new: true }
    );
    if (!updatedNote) {
      return res.status(404).json({ message: "Note not found." });
    }
    res.status(200).json(updatedNote);
  } catch (error) {
    console.log("Error in updateNote!!");
    res.status(500).json({ message: "Error in updateNote!!" });
  }
}

export async function deleteNote(req, res) {
  try {
    const deletedNote = await Note.findByIdAndDelete(req.params.id);
    if (!deletedNote) {
      return res.status(404).json({ message: "Note not found." });
    }
    res.status(200).json({ message: "Delete this note successfully!!" });
  } catch (error) {
    console.log("Error in deleteNote!!");
    res.status(500).json({ message: "Error in deleteNote!!" });
  }
}
