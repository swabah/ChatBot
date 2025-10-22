import { useState, useEffect, useCallback } from 'react';
import ChatBot from './ChatBot';
import ChatSidebar, { type ConversationItem } from './ChatSidebar';
import type { Message } from './ChatMessages';

type ConversationHistory = {
   id: string;
   messages: Message[];
   title: string;
   timestamp: Date;
};

const STORAGE_KEY = 'chatbot-conversations';

function ChatBotWithHistory() {
   const [conversations, setConversations] = useState<ConversationHistory[]>(
      []
   );
   const [activeConversationId, setActiveConversationId] = useState<string>(
      () => crypto.randomUUID()
   );
   const [key, setKey] = useState(0); // Force ChatBot re-mount
   const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false); // Collapse state

   // Load conversations from localStorage on mount
   useEffect(() => {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
         try {
            const parsed = JSON.parse(stored) as ConversationHistory[];
            const conversationsWithDates = parsed.map((conv) => ({
               ...conv,
               timestamp: new Date(conv.timestamp),
            }));
            setConversations(conversationsWithDates);

            // Set active conversation to the most recent one if available
            if (conversationsWithDates.length > 0) {
               setActiveConversationId(conversationsWithDates[0].id);
            }
         } catch (e) {
            console.error('Failed to load conversations:', e);
         }
      }
   }, []);

   const handleSaveConversation = useCallback(
      (convId: string, messages: Message[]) => {
         if (messages.length === 0) return;

         const currentConvIndex = conversations.findIndex(
            (conv) => conv.id === convId
         );
         const title = messages[0]?.content.slice(0, 50) || 'New Conversation';
         const updatedConv: ConversationHistory = {
            id: convId,
            messages,
            title,
            timestamp: new Date(),
         };

         let updatedConversations: ConversationHistory[];
         if (currentConvIndex >= 0) {
            updatedConversations = [...conversations];
            updatedConversations[currentConvIndex] = updatedConv;
         } else {
            updatedConversations = [updatedConv, ...conversations];
         }

         setConversations(updatedConversations);
         localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(updatedConversations)
         );
      },
      [conversations]
   );

   const handleSelectConversation = useCallback((convId: string) => {
      setActiveConversationId(convId);
      setKey((prev) => prev + 1); // Force re-mount to reset state
   }, []);

   const handleNewConversation = useCallback(() => {
      const newId = crypto.randomUUID();
      setActiveConversationId(newId);
      setKey((prev) => prev + 1); // Force re-mount to reset state
   }, []);

   const handleToggleSidebar = useCallback(() => {
      setIsSidebarCollapsed((prev) => !prev);
   }, []);

   const conversationItems: ConversationItem[] = conversations.map((conv) => ({
      id: conv.id,
      title: conv.title,
      lastMessage: conv.messages[conv.messages.length - 1]?.content,
      timestamp: conv.timestamp,
   }));

   const currentConversation = conversations.find(
      (conv) => conv.id === activeConversationId
   );

   return (
      <div className="flex max-h-screen w-full overflow-hidden">
         <ChatSidebar
            conversations={conversationItems}
            activeConversationId={activeConversationId}
            onSelectConversation={handleSelectConversation}
            onNewConversation={handleNewConversation}
            isCollapsed={isSidebarCollapsed}
            onToggleCollapse={handleToggleSidebar}
         />
         <div
            className={`flex-1 overflow-hidden transition-all duration-300 ${isSidebarCollapsed ? 'pl-16' : 'pl-64'}`}
         >
            <ChatBot
               key={key}
               conversationId={activeConversationId}
               initialMessages={currentConversation?.messages || []}
               onMessagesChange={(messages: Message[]) =>
                  handleSaveConversation(activeConversationId, messages)
               }
            />
         </div>
      </div>
   );
}

export default ChatBotWithHistory;
