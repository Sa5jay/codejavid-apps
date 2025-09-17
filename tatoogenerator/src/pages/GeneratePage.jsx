import { useState } from "react"
import IdeaForm from "../components/IdeaForm"
import ImagePreview from "../components/ImagePreview"
import InkLoader from "../components/InkLoader"

const GeneratePage = () => {

  const [image, setImage] = useState(null);
  const [loading, setloading] = useState(null);
  const [error, setError] = useState(null);



  const handleGenerate = async (prompt) =>{
    try{
       setloading(true)
       setError("")
       setImage(null)

       const res= await fetch('https://openrouter.ai/api/v1/chat/completions',{
        method:'POST',
        headers:{
          Authorization:`Bearer ${import.meta.env.VITE_API_KEY}`,
          'HTTP-Referer':'http://localhost:5173',
          'X-Title':'AI Tattoo Generator',
          'Content-Type':'application/json'
        },
        body: JSON.stringify({
          model:'google/gemini-2.5-flash-image-preview:free',
          messages:[
            {
              role:'user',
              content:`Create a unique tattoo design based on this idea:${prompt}.
              The tattoo style must be clean, high-contrast and suitable for body ink.
              Prefer black and white with detailed line art and shading. Avoid text and backgrounds.`
            },
          ],
          modalities:["image", "text"]
        }),
       });
       const text=await res.text();
       if(!text) throw new Error ("Empty response from model")
        const data = JSON.parse(text)
        const msg=data?.choices?.[0]?.message
        const imageUrl = msg?.images?.[0]?.image_url?.url
        

        if(!imageUrl) throw new Error("No images retuned by the model")
        setImage(imageUrl)

    }catch(err){
       console.error(err)
       setError("Failed to generate image. check API key/model")
    }finally{
      setloading(false)
    }
  }
  return (
    <main className="max-w-5xl mx-auto px-6 py-12">
      <IdeaForm onGenerate={handleGenerate}/>
      <div className="mt-8">
       {loading ? <InkLoader label="Drawing your tattoo..." /> : <ImagePreview image={image} error={error} />  }
      </div>
      
      
    </main>
  )
}

export default GeneratePage