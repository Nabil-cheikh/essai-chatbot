import { useState } from 'react';
import { SendBar } from './components/SendBar';
import { ListOfMessages } from './components/ListOfMessages';

function App() {
  const [messages, setMessages] = useState([
    { text: "Hello there" }
  ]);

  function handleMessage(message: string) {
    setMessages([...messages, { text: message }]);
  }


  return (
    <div className='mx-auto flex flex-col items-center '>
      <ListOfMessages messages={messages} />
      <SendBar handleAction={handleMessage}/>
    </div>
  )
}

export default App;
