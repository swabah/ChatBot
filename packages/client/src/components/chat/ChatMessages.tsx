import { useEffect, useRef } from 'react';
import ReactMarkdown from 'react-markdown';

export type Message = {
   content: string;
   role: 'user' | 'bot';
};

type Props = {
   messages: Message[];
};

function ChatMessages({ messages }: Props) {
   const lastMessageRef = useRef<HTMLDivElement | null>(null);

   useEffect(() => {
      lastMessageRef.current?.scrollIntoView({ behavior: 'smooth' });
   }, [messages]);

   const onCopyMessage = (e: React.ClipboardEvent) => {
      const selection = window.getSelection()?.toString().trim();
      if (selection) {
         e.preventDefault();
         e.clipboardData.setData('text/plain', selection);
      }
   };

   return (
      <div className="flex flex-col gap-4">
         {messages.map((msg, index) => (
            <article
               className={`prose prose-invert:unset max-w-md px-5 py-3 rounded-3xl shadow-xs ${
                  msg.role === 'user'
                     ? 'self-end bg-primary text-primary-foreground'
                     : 'self-start bg-muted text-foreground'
               }`}
               onCopy={onCopyMessage}
               ref={index === messages.length - 1 ? lastMessageRef : null}
               key={index}
            >
               <ReactMarkdown>{msg.content}</ReactMarkdown>
            </article>
         ))}
      </div>
   );
}

export default ChatMessages;
