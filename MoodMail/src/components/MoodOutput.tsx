import { Input } from "@/components/ui/input"
import {Textarea} from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"

type Props ={
  subject:string,
  footer:string,
  onReset:()=> void
}

const MoodOutput = ({subject, footer, onReset}: Props) => {
  return (
    <div className="space-y-4">
      <h2 className="font-medium">Subject:</h2>
      <Input value={subject} readOnly/>
      <h2 className="font-medium">Footer:</h2>
      <Textarea value={footer} readOnly/>
      <Button className="w-full" variant="destructive" onClick={onReset}>Reset</Button>
    </div>
  )
}

export default MoodOutput