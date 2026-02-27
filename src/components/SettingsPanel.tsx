import React from 'react';
import '../styles/SettingsPanel.css';

interface SelectedNode {
  id: string;
  data: {
    label: string;
    text: string;
  };
}

interface SettingsPanelProps {
  selectedNode: SelectedNode | null;
  onTextChange: (text: string) => void;
}

/**
 * SettingsPanel Component
 * Displays when a node is selected
 * Allows editing of node properties (text content for TextNode)
 * Extensible to support different node types and their properties
 */
const SettingsPanel: React.FC<SettingsPanelProps> = ({
  selectedNode,
  onTextChange,
}) => {
  if (!selectedNode) {
    return (
      <div className="settings-panel empty">
        <p>Select a node to edit</p>
      </div>
    );
  }

  return (
    <div className="settings-panel">
      <h3>Settings</h3>
      <div className="node-id">
        <label>Node ID:</label>
        <span className="id-value">{selectedNode.id}</span>
      </div>

      {/* Text input for TextNode */}
      <div className="form-group">
        <label htmlFor="node-text">Message Text:</label>
        <textarea
          id="node-text"
          className="text-input"
          value={selectedNode.data.text}
          onChange={(e) => onTextChange(e.target.value)}
          placeholder="Enter message text here..."
        />
      </div>

      <div className="form-group">
        <label>Character Count:</label>
        <span className="char-count">{selectedNode.data.text.length}</span>
      </div>
    </div>
  );
};

export default SettingsPanel;
