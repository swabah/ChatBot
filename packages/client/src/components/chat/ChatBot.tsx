import axios from 'axios';
import { useRef, useState, useEffect, useCallback } from 'react';
import Typingindicator from './Typingindicator';
import ChatMessages, { type Message } from './ChatMessages';
import ChatInput, { type ChatFormData } from './ChatInput';
import popSound from '@/assets/sounds/pop.mp3';
import notificationSound from '@/assets/sounds/notification.mp3';

const popAudio = new Audio(popSound);
popAudio.volume = 0.1;

const notificationAudio = new Audio(notificationSound);
notificationAudio.volume = 0.2;

type ChatResponse = {
   message: string;
};

type Props = {
   conversationId?: string;
   initialMessages?: Message[];
   onMessagesChange?: (messages: Message[]) => void;
};

const ChatBot = ({
   conversationId: propConversationId,
   initialMessages = [],
   onMessagesChange,
}: Props = {}) => {
   const [messages, setMessages] = useState<Message[]>(initialMessages);
   const [isBotTyping, setBotTyping] = useState(false);
   const [error, setError] = useState('');
   const conversationId = useRef(propConversationId || crypto.randomUUID());

   // Update conversation ID if prop changes
   useEffect(() => {
      if (propConversationId) {
         conversationId.current = propConversationId;
      }
   }, [propConversationId]);

   // Notify parent when messages change
   useEffect(() => {
      if (onMessagesChange) {
         onMessagesChange(messages);
      }
   }, [messages, onMessagesChange]);

   const onSubmit = useCallback(async ({ prompt }: ChatFormData) => {
      try {
         setMessages((prev) => [...prev, { content: prompt, role: 'user' }]);
         setBotTyping(true);
         setError('');
         popAudio.play();

         const { data } = await axios.post<ChatResponse>('/api/chat', {
            prompt,
            conversationId: conversationId.current,
         });

         setMessages((prev) => [
            ...prev,
            { content: data.message, role: 'bot' },
         ]);
         notificationAudio.play();
      } catch (error) {
         console.log(error);
         setError('Something went wrong. Please try again later.');
      } finally {
         setBotTyping(false);
      }
   }, []);

   return (
      <div className="flex flex-col justify-center items-center bg-background text-foreground p-10 overflow-auto">
         <div className="flex relative flex-col h-full max-w-xl w-xl">
            <div className="flex flex-col flex-1 gap-4 pb-20">
               <ChatMessages messages={messages} />
               {isBotTyping && <Typingindicator />}
               {error && (
                  <div className="p-3 py-1 self-start rounded-3xl max-w-md bg-destructive/10 text-destructive">
                     {error}
                  </div>
               )}
            </div>
            <div className="fixed bottom-0 w-full max-w-xl py-10 bg-linear-to-t from-background via-background to-transparent">
               <ChatInput onSubmit={onSubmit} />
            </div>
         </div>
      </div>
   );
};

export default ChatBot;
