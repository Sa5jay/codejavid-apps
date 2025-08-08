import React from 'react'

interface Props{
  query: string,
  setQuery: (val:string)=> void
}

const SearchBar:React.FC<Props> = ({query, setQuery}) => {
  // const handleChange = (e: React.ChangeEvent<HTMLInputElement>)=>{
  //   setQuery(e.target.value);
  // }
  return (
    <div>
      <input placeholder="Search for mood gifs (e.g. sad)"value={query} onChange={(e)=> setQuery(e.target.value)} className='border rounded-md shadow-sm px-4 w-full py-2'/>
    </div>
  )
}

export default SearchBar