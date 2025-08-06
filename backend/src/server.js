import express from 'express';  // To use import we have to add type: module iunder the script in the package.json
import notesRoutes from './routes/notesRoutes.js';
const app =  express();

app.use('/api/notes', notesRoutes); //use a middleware to import and use when endpoint is common int the route

app.listen(4000, () => {
    console.log("Server is running on port 4000");
});