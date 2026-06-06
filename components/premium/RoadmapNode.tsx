'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { motion } from 'framer-motion';
import type { RoadmapNode as RoadmapNodeType } from '@/lib/devops-roadmap-data';
import { getRoadmapNodeColor } from '@/lib/devops-roadmap-data';

interface RoadmapNodeProps {
  node: RoadmapNodeType;
  level: number;
}

export function RoadmapNode({ node, level }: RoadmapNodeProps) {
  const [isExpanded, setIsExpanded] = useState(level < 2);
  const color = getRoadmapNodeColor(node.type);
  const hasChildren = node.children && node.children.length > 0;
  const paddingLeft = level * 24;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: level * 0.05 }}
      className="mb-4"
    >
      <div
        style={{ paddingLeft: `${paddingLeft}px` }}
        className="flex items-start gap-3"
      >
        {hasChildren && (
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="mt-1 p-1 hover:bg-muted rounded transition-colors flex-shrink-0"
            aria-label={isExpanded ? 'Collapse' : 'Expand'}
          >
            <motion.div
              animate={{ rotate: isExpanded ? 180 : 0 }}
              transition={{ duration: 0.2 }}
            >
              <ChevronDown size={16} className="text-foreground/60" />
            </motion.div>
          </button>
        )}
        
        {!hasChildren && <div className="w-8" />}

        <motion.div
          whileHover={{ scale: 1.05 }}
          className="flex-1"
        >
          <div
            className="px-4 py-2 rounded-lg border transition-all cursor-default"
            style={{
              borderColor: color,
              background: `${color}15`,
            }}
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex-1">
                <h4 className="font-semibold text-sm" style={{ color }}>
                  {node.title}
                </h4>
                {node.description && (
                  <p className="text-xs text-foreground/60 mt-1">
                    {node.description}
                  </p>
                )}
              </div>
              <span
                className="text-xs px-2 py-1 rounded whitespace-nowrap"
                style={{
                  background: color,
                  color: '#0C0C0C',
                  opacity: node.type === 'optional' ? 0.5 : 1,
                }}
              >
                {node.type}
              </span>
            </div>
          </div>
        </motion.div>
      </div>

      {hasChildren && isExpanded && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          {node.children?.map((child) => (
            <RoadmapNode key={child.id} node={child} level={level + 1} />
          ))}
        </motion.div>
      )}
    </motion.div>
  );
}
