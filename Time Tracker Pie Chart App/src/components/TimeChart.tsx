import { Pie} from "react-chartjs-2"
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import { Button } from "./ui/button";

ChartJS.register(ArcElement, Tooltip, Legend);

interface Props{
    data: {activity: string, hours: number}[],
    onClick: () => void
}
const TimeChart = ({data, onClick}:Props) => {
    const chartData = {
           labels: data.map((d)=> d.activity),
           datasets:[
            {
                label:"Hours",
                data:data.map((d)=> d.hours),
                backgroundColor: [
                    '#FF6384',
                    '#36A2EB',
                    '#FFCE56',
                    '#4BC0C0',
                    '#9966FF',
                    '#FF9F40',
                ],
                borderwidth: 1
            }
           ]
    }
    
  return( 
    <div>
        <h2 className="text-2xl font-bold">Activity Chart</h2>
        <Pie data={chartData}/>
         <Button className="w-full mt-5" onClick={onClick}>Reset</Button>
    </div>
         
  )
}

export default TimeChart