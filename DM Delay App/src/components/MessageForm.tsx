import { Textarea } from './ui/textarea'
import {Input} from './ui/input'
import { Button } from './ui/button'
import { useState } from 'react'



const MessageForm = () => {

const [message, setMessage] = useState<string>('');
const [delay, setDelay] = useState<number>(0);
const [isSending, setIsSending] = useState<boolean>(false);
const [timerId, setTimerId] = useState<NodeJS.Timeout | null>(null);
const [sentmessage, setSentMessage] = useState<string>("");

const handleSend = () => {
      sendBefore();
       setIsSending(true);
       const id = setTimeout (()=>{
        setSentMessage(message);
        sendSuccess();
        setMessage('');
        setIsSending(false);
       }, delay * 1000);
        setTimerId(id);
}

const handleCancel = () => {
    if(timerId) 
    clearTimeout(timerId);
    setIsSending(false);
}
const sendBefore = () =>{
  if(message === '') {
    alert('message cannot be empty');
    return;
  }
}
const sendSuccess = () => {
  if(sentmessage) {
    alert(`Message sent successfully`);
    return;
  }
}

  return (
    <div className="max-w-md mx-auto -mt-20 p-6 border rounded-lg shadow-sm bg-white space-y-4">
        <h2 className='text-2xl font-bold text-grey-800'>DM Delay App</h2>

        <Textarea placeholder='Type your message here..' value={message} onChange={(e)=> setMessage(e.target.value)}/>

        <Input type='number' placeholder='delay in seconds' value={delay} onChange={(e)=> setDelay(Number(e.target.value))} disabled={isSending}/>
        
        {!isSending ? (
          <Button className='w-full'  onClick={handleSend}>
            Send with delay
          </Button>
        ) : (
          <Button className='w-full' variant="destructive" onClick={handleCancel}>
            Cancel Sending
          </Button>
        )}

        {sentmessage && (
          <div className='bg-green-100 border rounded p-3 text-green-900'>
            <p className='font-semibold'>Message Sent:</p>
            <p>{sentmessage}</p>
          </div>
        )}
        
    </div>
  )
}

export default MessageForm