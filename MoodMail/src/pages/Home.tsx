import MoodInput from '@/components/MoodInput';
import MoodOutput from '@/components/MoodOutput';
import {useState} from 'react';

const Home = () => {
  const [mood, setMood]=useState("");
  const [subject, setSubject]=useState("");
  const [footer, setFooter]=useState("");
  const [generated, setGenerated]=useState(false);
 
  const handleGenerate = () => {
    const lowerMood = mood.toLowerCase();
    if(lowerMood.includes("happy")) {
      setSubject("Glad to Hear You Are Happy!");
      setFooter("Stay happy and keep smiling!");
    } else if(lowerMood.includes("sad")) {
      setSubject("Just a tough Day");
      setFooter("It's okay to feel sad sometimes. Take care!");
    } else if(lowerMood.includes("angry")) {
      setSubject("Be cool, Stay Calm");
      setFooter("Channel your anger positively!");
    } else {
      setSubject("Mood Upadte");
      setFooter("Catch you later!");
    }
    setGenerated(true); 
  }

  const handleReset = () => {
    setMood("");
    setSubject("");
    setFooter("");  
    setGenerated(false);
  }
  
  const messageEmpty=()=>{
       if(mood=='') {
        alert("Define your mood");
  }
}

    return (
    <div className='max-w-xl mx-auto mt-20 p-6 shadow-sm rounded-lg bg-whiteN space-y-4'>
        <div className='text-grey-800 font-bold text-2xl'>MoodMail Generator</div>
    {!generated ? (
      <MoodInput mood={mood} setMood={setMood} onGenerate={handleGenerate} disabled={generated}/>
    ) : (
      <MoodOutput subject={subject} footer={footer} onReset={handleReset} />
    )}
    
  
    </div>
    
  )
}

export default Home