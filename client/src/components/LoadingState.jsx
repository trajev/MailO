import { Sparkles, Loader2 } from 'lucide-react';

export default function LoadingState() {
  return (
    <div className="card bg-base-100 border border-base-200 p-8 rounded-2xl flex flex-col items-center justify-center text-center animate-pulse min-h-[350px] space-y-4">
      <div className="relative">
        <div className="absolute inset-0 bg-primary/20 rounded-full blur-lg animate-ping"></div>
        <div className="relative bg-primary/10 p-4 rounded-full text-primary">
          <Loader2 className="w-8 h-8 animate-spin" />
        </div>
      </div>
      <div>
        <h3 className="font-bold text-lg text-base-content flex items-center justify-center gap-2">
          <Sparkles className="w-5 h-5 text-secondary animate-bounce" />
          Drafting Email with AI
        </h3>
        <p className="text-sm text-base-content/60 max-w-sm mt-2">
          Crafting the perfect phrasing and tone for your message. This will only take a moment.
        </p>
      </div>
    </div>
  );
}

