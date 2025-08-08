import SearchBar from '@/components/SearchBar';
import GifGrid from '@/components/GifGrid';
import { useState } from 'react';

const Home = () => {
  const [query, setQuery] = useState("");
    return (
    <div className='max-w-4xl mx-auto text-center w-full space-y-6 p-5'>
        <h1 className='text-3xl font-bold'>Gif Generate</h1>
        <SearchBar query={query} setQuery={setQuery}/>
        <GifGrid query={query}/>
    </div>
  )
}

export default Home