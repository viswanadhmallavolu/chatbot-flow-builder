import React from 'react';
import '../styles/NodesPanel.css';

interface Node {
  id: string;
  label: string;
  type: string;
}

interface NodesPanelProps {
  onNodeDragStart: (event: React.DragEvent, nodeType: string, nodeLabel: string) => void;
}

/**
 * NodesPanel Component
 * Displays available node types that can be dragged onto the canvas
 * Extensible design allows for easy addition of new node types in the future
 */
const NodesPanel: React.FC<NodesPanelProps> = ({ onNodeDragStart }) => {
  // List of available node types - easily extensible for new node types
  const availableNodes: Node[] = [
    {
      id: 'text-node',
      label: 'Message',
      type: 'textNode',
    },
    // Future node types can be added here:
    // { id: 'condition-node', label: 'Condition', type: 'conditionNode' },
    // { id: 'action-node', label: 'Action', type: 'actionNode' },
  ];

  return (
    <div className="nodes-panel">
      <h3>Nodes</h3>
      <div className="nodes-list">
        {availableNodes.map((node) => (
          <div
            key={node.id}
            className="node-item"
            draggable
            onDragStart={(event) =>
              onNodeDragStart(event, node.type, node.label)
            }
          >
            <span className="node-icon">📝</span>
            <span className="node-name">{node.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default NodesPanel;
