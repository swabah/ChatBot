import { useEffect, useRef, type KeyboardEvent } from 'react';
import { FaArrowUp } from 'react-icons/fa';
import { Button } from '../ui/button';
import { useForm } from 'react-hook-form';

export type ChatFormData = {
   prompt: string;
};

type Props = {
   onSubmit: (data: ChatFormData) => void;
};

function ChatInput({ onSubmit }: Props) {
   const textareaRef = useRef<HTMLTextAreaElement | null>(null);
   const { register, handleSubmit, reset, watch, formState } =
      useForm<ChatFormData>({
         mode: 'onChange',
      });

   const value = watch('prompt');

   useEffect(() => {
      const textarea = textareaRef.current;
      if (textarea) {
         textarea.style.height = 'auto';
         textarea.style.height = textarea.scrollHeight + 'px';
      }
   }, [value]);
   const Submit = handleSubmit((data) => {
      reset({ prompt: '' });
      onSubmit(data);
   });

   const handleKeyDown = (e: KeyboardEvent<HTMLFormElement>) => {
      if (e.key === 'Enter' && !e.shiftKey) {
         e.preventDefault();
         Submit();
      }
   };

   const setTextareaRef = (e: HTMLTextAreaElement | null) => {
      register('prompt').ref(e);
      textareaRef.current = e;
   };

   return (
      <form
         onSubmit={Submit}
         onKeyDown={handleKeyDown}
         className="flex w-xl gap-2 p-1 bg-background rounded-3xl items-start border border-input shadow-xs"
      >
         <textarea
            {...register('prompt', {
               required: true,
               validate: (value) => value.trim().length > 0,
            })}
            ref={setTextareaRef}
            autoFocus
            placeholder="Ask anything..."
            className="w-full text-sm px-4 p-2 placeholder:text-muted-foreground text-foreground whitespace-pre-wrap overflow-hidden border-0 focus:outline-0 resize-none bg-transparent"
            maxLength={500}
            rows={1}
         />
         <Button
            disabled={!formState.isValid}
            size="icon"
            className="rounded-full"
         >
            <FaArrowUp />
         </Button>
      </form>
   );
}

export default ChatInput;
