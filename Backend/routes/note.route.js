import express from "express"
import { createNote, deleteNote, getNotes, updateNotes } from "../controllers/Note.controller.js"

const router = express.Router()

router.post("/create-note" , createNote)
// the above function means that when we go to route create-note a function named createNote will run that is the part of the controllers folder
router.get("/get-notes" , getNotes)
router.put("/update-notes/:id" , updateNotes)
router.delete("/delete-note/:id" , deleteNote)
export default router