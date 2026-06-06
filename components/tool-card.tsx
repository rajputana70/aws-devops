import Link from 'next/link';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import type { Tool } from '@/lib/tools-data';

interface ToolCardProps {
  tool: Tool;
  isBookmarked: boolean;
  onBookmarkToggle: () => void;
}

export default function ToolCard({ tool, isBookmarked, onBookmarkToggle }: ToolCardProps) {
  return (
    <Card className="bg-card border-border p-6 hover:border-primary transition-smooth hover:shadow-lg hover:shadow-primary/20 flex flex-col h-full">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="text-4xl">{tool.icon}</div>
        <button
          onClick={onBookmarkToggle}
          className="text-2xl hover:scale-110 transition"
          aria-label={isBookmarked ? 'Remove bookmark' : 'Add bookmark'}
        >
          {isBookmarked ? '⭐' : '☆'}
        </button>
      </div>

      {/* Content */}
      <h3 className="text-xl font-bold text-foreground mb-2">{tool.name}</h3>
      <p className="text-sm text-foreground/70 mb-4">{tool.description}</p>

      {/* Tags */}
      <div className="flex flex-wrap gap-2 mb-4">
        <span className="px-2 py-1 rounded text-xs bg-muted text-foreground">
          {tool.category}
        </span>
        <span className={`px-2 py-1 rounded text-xs ${
          tool.difficulty === 'beginner'
            ? 'bg-green-400/20 text-green-400'
            : tool.difficulty === 'intermediate'
            ? 'bg-yellow-400/20 text-yellow-400'
            : 'bg-red-400/20 text-red-400'
        }`}>
          {tool.difficulty.charAt(0).toUpperCase() + tool.difficulty.slice(1)}
        </span>
      </div>

      {/* Footer */}
      <div className="mt-auto pt-4 border-t border-border">
        <Button asChild variant="ghost" className="w-full text-primary hover:text-primary/80">
          <Link href={`/tools/${tool.id}`}>
            Learn More →
          </Link>
        </Button>
      </div>
    </Card>
  );
}
