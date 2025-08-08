import { Input } from "./ui/input"
import { Button } from "./ui/button"
import { useState } from "react"

interface Props{
  onAdd: (activity: string, hours: number)=>void;
}
const TimeChartForm = ({onAdd}:Props) => {
  const [activity, setActivity] = useState("");
  const [hours, setHours] = useState("");
  
  const handleSubmit = () => {
    if(!activity.trim() || !hours) alert("Please fill in both fields.");
    onAdd(activity, Number(hours));
    setActivity("");
    setHours("");
  }

  return (
    <div className="space-y-4">
      <Input value={activity} onChange={(e)=> setActivity(e.target.value)}placeholder="Activities (eg:sleep)"/>
      <Input value={hours} onChange={(e)=> setHours(e.target.value)} type="number" placeholder="Hours (eg:5)"/>
      <Button className="w-full" onClick={handleSubmit} >
        Add Activity 
      </Button>
    </div>
    
  )
}

export default TimeChartForm