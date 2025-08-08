import NotesForm from "@/components/NoteForm"
import NoteList from "@/components/NoteList"

const Home = () => {
  return (
    <div className='flex  items-center justify-center max-w-screen-sm bg-gray-50 px-4 py-8 mx-auto w-full '>
      <div className='w-full'>
        <h1 className='text-3xl font-bold text-center mb-6 '>Notes Nest</h1>
        <div className="bg-white p-6 rounded-lg shadow">
          <NotesForm />
        </div>
        <NoteList />
      </div>
        
    </div>
  )
}

export default Home