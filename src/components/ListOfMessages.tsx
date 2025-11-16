import { Message } from './Message';

interface MessageType {
  text: string;
}

export function ListOfMessages({messages}: {messages: Array<MessageType>}) {
  return (
    <div className='p-1'>
      {messages.map((message, index) => (
        <Message key={index} contenu={message.text} />
      ))}
    </div>
  )
}
