import React from "react";
import { Sparkles } from "lucide-react";

interface EnhancedTextPreviewProps {
  enhancedPreview: string;
  onUpdate: (text: string) => void;
  onDiscard: () => void;
}

export const EnhancedTextPreview: React.FC<EnhancedTextPreviewProps> = ({
  enhancedPreview,
  onUpdate,
  onDiscard,
}) => {
  return (
    <div className="p-2 bg-primary/5 border border-primary/20 rounded-lg space-y-1.5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1">
          <Sparkles size={9} className="text-primary" />
          <span className="text-[9px] font-medium text-primary">已增强：请在下方编辑后生成</span>
        </div>
        <button
          onClick={onDiscard}
          className="text-[9px] text-text-muted hover:text-red-400 transition-colors"
        >
          放弃
        </button>
      </div>
      <textarea
        value={enhancedPreview}
        onChange={(e) => onUpdate(e.target.value)}
        className="w-full h-24 px-2 py-1.5 text-[10px] bg-background-tertiary rounded-md border border-primary/20 focus:border-primary/50 focus:outline-none resize-none text-text-primary leading-relaxed"
      />
    </div>
  );
};
