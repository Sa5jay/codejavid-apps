import { Input } from "./ui/input"
import {Button} from "./ui/button" 
import { useState } from "react"
import {db} from "@/lib/firebase"
import { addDoc, collection,serverTimestamp } from "firebase/firestore"
import toast from 'react-hot-toast';

const NoteForm = () => {

const [note, setNote] = useState("");
const [loading, setLoading] = useState(false);
const handleSubmit = async() => {
  if(!note.trim()) {
    toast.error("please fill the note");
  }else{
    await addDoc(collection(db, "notes"),{
    content: note,
    createdAT:serverTimestamp()
  })

  setNote("");
  setLoading(false);
  toast.success("Note added successfully");

  }
  
  
}

  return (
    <div className="space-y-2">
      <Input
      placeholder="Type your note here..."
      value={note}
      onChange={(e) => setNote(e.target.value)}
      minLength={50}
      />
      <Button className="w-full mt-3" onClick={handleSubmit} disabled={loading}>
        {loading ? "Saving..." : "Save Note"}
      </Button>


    </div>
  )
}

export default NoteForm