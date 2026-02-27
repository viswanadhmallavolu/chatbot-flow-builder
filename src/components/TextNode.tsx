import React from 'react';
import { Handle, Position } from 'reactflow';
import '../styles/TextNode.css';

interface TextNodeProps {
  data: {
    label: string;
    text: string;
  };
  isConnecting?: boolean;
  isSelected?: boolean;
}

/**
 * TextNode Component
 * Renders a text message node with:
 * - A target handle (top) that can accept multiple incoming edges
 * - A source handle (bottom) that can only have one outgoing edge
 * - Displays the text content of the node
 */
const TextNode: React.FC<TextNodeProps> = ({ data, isSelected }) => {
  return (
    <div className={`text-node ${isSelected ? 'selected' : ''}`} style={{ pointerEvents: 'auto' }}>
      {/* Target handle - accepts multiple incoming connections */}
      <Handle
        type="target"
        position={Position.Top}
        className="handle target-handle"
      />

      {/* Node content */}
      <div className="node-content" style={{ pointerEvents: 'auto' }}>
        <div className="node-label">{data.label}</div>
        <div className="node-text">{data.text || 'Empty message'}</div>
      </div>

      {/* Source handle - only one outgoing connection allowed */}
      <Handle
        type="source"
        position={Position.Bottom}
        className="handle source-handle"
      />
    </div>
  );
};

export default TextNode;
