import { Send} from "lucide-react"
import { useState } from "react"


const IdeaForm = ({onGenerate}) => {
  const [val, setVal] = useState('');

  const submit = (e) => {
    e.preventDefault();
    const idea = val.trim();
    if(!idea) return;
    onGenerate(idea);
  }
  return (
    <form className='flex flex-col md:flex-row gap-3 ' onSubmit={submit}>
        <input 
        type='text' 
        value={val}
        onChange={(e) => setVal(e.target.value)}
        placeholder='Minimalist phoenix with geometric wings' 
        className='flex-1 border rounded-xl px-4 py-3  outline-none'/>
        <button type='submit' className='inline-flex gap-2 bg-indigo-600 hover:bg-indigo-700 text-white items-center justify-center px-5 py-3 rounded-xl font-semibold shadow-sm'>
          <Send className="w-4 h-4"/>
          Generate
        </button>
    </form>
  )
}

export default IdeaForm