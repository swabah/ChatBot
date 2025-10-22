import { Button } from '../ui/button';
import {
   FaPlus,
   FaComment,
   FaSearch,
   FaBook,
   FaFolder,
   FaAngleLeft,
   FaAngleRight,
} from 'react-icons/fa';

export type ConversationItem = {
   id: string;
   title: string;
   lastMessage?: string;
   timestamp: Date;
};

type Props = {
   conversations: ConversationItem[];
   activeConversationId: string;
   onSelectConversation: (conversationId: string) => void;
   onNewConversation: () => void;
   isCollapsed?: boolean;
   onToggleCollapse?: () => void;
};

function ChatSidebar({
   conversations,
   activeConversationId,
   onSelectConversation,
   onNewConversation,
   isCollapsed = false,
   onToggleCollapse,
}: Props) {
   // Group conversations by time period
   const groupedConversations = () => {
      const today: ConversationItem[] = [];
      const previousWeek: ConversationItem[] = [];
      const older: ConversationItem[] = [];

      const now = new Date();
      conversations.forEach((conv) => {
         const diff = now.getTime() - conv.timestamp.getTime();
         const days = Math.floor(diff / 86400000);

         if (days === 0) {
            today.push(conv);
         } else if (days < 7) {
            previousWeek.push(conv);
         } else {
            older.push(conv);
         }
      });

      return { today, previousWeek, older };
   };

   const { today, previousWeek, older } = groupedConversations();

   const renderConversationGroup = (
      items: ConversationItem[],
      title: string
   ) => {
      if (items.length === 0) return null;

      return (
         <div className="mb-4">
            <h3
               className={`text-xs font-semibold text-sidebar-foreground/50 uppercase tracking-wider px-3 mb-3  ${
                  isCollapsed && ' hidden'
               }`}
            >
               {title}
            </h3>
            <div
               className={`flex flex-col ${isCollapsed ? 'gap-2' : 'gap-1'} `}
            >
               {items.map((conversation) => (
                  <button
                     key={conversation.id}
                     onClick={() => onSelectConversation(conversation.id)}
                     className={`w-full text-left px-3 py-2.5 rounded-lg transition-all duration-150 hover:bg-sidebar-accent/80 group relative ${
                        activeConversationId === conversation.id
                           ? 'bg-sidebar-accent text-sidebar-accent-foreground'
                           : 'text-sidebar-foreground hover:text-sidebar-foreground'
                     }`}
                  >
                     <div className="flex items-center gap-3">
                        <FaComment className="size-4 shrink-0 opacity-60" />
                        <div
                           className={`flex-1 min-w-0  ${
                              isCollapsed && 'hidden'
                           }`}
                        >
                           <p className="text-sm truncate">
                              {conversation.title}
                           </p>
                        </div>
                     </div>
                  </button>
               ))}
            </div>
         </div>
      );
   };

   return (
      <aside
         className={`flex flex-col min-h-screen bg-sidebar fixed left-0 border-r border-sidebar-border shrink-0  ${isCollapsed ? 'w-16' : 'w-64'}`}
      >
         {/* Header */}
         <div
            className={`p-3 border-b border-sidebar-border flex ${isCollapsed ? 'flex-col space-y-2' : 'items-center justify-between'}`}
         >
            <Button
               onClick={onToggleCollapse}
               className="w-fit justify-start gap-3 h-10 text-sm font-medium hover:bg-sidebar-accent/60 transition-colors"
               variant="ghost"
            >
               {isCollapsed ? (
                  <>
                     <FaAngleRight className="size-5 transition-transform duration-300" />
                  </>
               ) : (
                  <>
                     <FaAngleLeft className="size-5 transition-transform duration-300" />
                  </>
               )}
            </Button>
            <div
               className={`transition-all duration-500 ease-in-out overflow-hidden`}
            >
               <Button
                  onClick={onNewConversation}
                  className="w-fit justify-start gap-3 h-10 text-sm font-medium hover:bg-sidebar-accent/60 transition-colors"
                  variant="ghost"
               >
                  <FaPlus className="size-4" />
               </Button>
            </div>
         </div>

         {/* Navigation Section */}
         <div className="p-3 border-b border-sidebar-border">
            <nav className="flex flex-col gap-1">
               <button className="flex items-center gap-3 px-3 py-2.5 text-sm text-sidebar-foreground hover:bg-sidebar-accent/60 rounded-lg transition-colors">
                  <FaSearch className="size-4 opacity-70" />
                  <span className={` ${isCollapsed && 'hidden'}`}>
                     Search chats
                  </span>
               </button>
               <button className="flex items-center gap-3 px-3 py-2.5 text-sm text-sidebar-foreground hover:bg-sidebar-accent/60 rounded-lg transition-colors">
                  <FaBook className="size-4 opacity-70" />
                  <span className={` ${isCollapsed && 'hidden'}`}>Library</span>
               </button>
               <button className="flex items-center gap-3 px-3 py-2.5 text-sm text-sidebar-foreground hover:bg-sidebar-accent/60 rounded-lg transition-colors">
                  <FaFolder className="size-4 opacity-70" />
                  <span className={`  ${isCollapsed && 'hidden'}`}>
                     Projects
                  </span>
               </button>
            </nav>
         </div>

         {/* Conversation List */}
         <div className="flex-1 overflow-y-auto p-3 pt-5">
            {conversations.length === 0 && !isCollapsed ? (
               <div className="flex flex-col items-center justify-center h-full text-sidebar-foreground/40 text-sm p-4 text-center">
                  <FaComment className="size-8 mb-3 opacity-40" />
                  <p className="font-medium">No conversations yet</p>
                  <p className="text-xs mt-1 opacity-70">
                     Start a new chat to begin
                  </p>
               </div>
            ) : (
               <div>
                  {renderConversationGroup(today, 'Today')}
                  {renderConversationGroup(previousWeek, 'Previous week')}
                  {renderConversationGroup(older, 'Older')}
               </div>
            )}
         </div>
      </aside>
   );
}

export default ChatSidebar;
