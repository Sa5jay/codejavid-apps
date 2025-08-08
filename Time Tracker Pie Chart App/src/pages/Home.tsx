import { Button } from "@/components/ui/button"
import TimeChartForm from "@/components/TimeChartForm"
import { useState } from "react"
import TimeChart from "@/components/TimeChart"

const Home = () => {
  const [data, setData] = useState<{activity: string, hours: number}[]>([]);

  const handleAdd=(activity: string, hours: number) => {
    setData((prev)=> [...prev, {activity, hours}]);
  }
  const handleReset = () => {
    setData([]);
  }
    
  return (
    <div className="flex-col mx-auto max-w-md mt-10 p-4 bg-white rounded-lg shadow-md space-y-4">
      <h2 className="text-2xl font-bold text-grey-800">Time Track</h2>
      
      <TimeChartForm onAdd={handleAdd}/>

      <TimeChart data={data} onClick={handleReset}/>
    </div>
  )
}

export default Home