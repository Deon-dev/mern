// This is gotten by putting the (req, res) in this file as a separate file
// exporting controllers to be used by the routes in the notesRoutes,js

export function getAllNotes(req, res) {
    res.status(200).send('My name is DeonThedeveloper and I am a Developer');
};

export function createNote(req, res) {
    res.status(201).json({message:"Note created successfully"});
};

export function updateNote(req, res) {
    res.status(200).json({message:"Note updated successfully"});
};

// or you can also export like this

export const deleteNote = (req, res) => {
    res.status(200).json({message:"Note deleted successfully"});
};