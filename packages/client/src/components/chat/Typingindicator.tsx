function Typingindicator() {
   return (
      <div className="p-3 pt-3 py-2 self-start bg-muted rounded-3xl flex gap-1">
         <Dot />
         <Dot className="[animation-delay:0.2s]" />
         <Dot className="[animation-delay:0.4s]" />
      </div>
   );
}

type DotProps = {
   className?: string;
};

const Dot = ({ className }: DotProps) => (
   <div
      className={`w-2 h-2 bg-foreground/70 rounded-full animate-bounce ${className}`}
   ></div>
);
export default Typingindicator;
