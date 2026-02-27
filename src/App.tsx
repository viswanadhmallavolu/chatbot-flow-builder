import React, { useState, useCallback, useRef } from 'react';
import { Node, Edge } from 'reactflow';
import FlowCanvas from './components/FlowCanvas';
import NodesPanel from './components/NodesPanel';
import SettingsPanel from './components/SettingsPanel';
import 'reactflow/dist/style.css';
import './styles/App.css';

/**
 * App Component
 * Main application component that manages the overall flow builder state
 * Coordinates between FlowCanvas, NodesPanel, and SettingsPanel
 */
function App() {
  const [selectedNode, setSelectedNode] = useState<Node | null>(null);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  
  // Reference to store the save callback from FlowCanvas
  const flowCanvasSaveRef = useRef<() => void>();

  /**
   * Handle node selection from canvas
   */
  const handleNodeSelect = useCallback((node: Node) => {
    setSelectedNode(node);
    setSaveError(null);
  }, []);

  /**
   * Handle text change in settings panel
   */
  const handleTextChange = useCallback((text: string) => {
    setSelectedNode((prevNode) => {
      if (!prevNode) return null;
      return {
        ...prevNode,
        data: {
          ...prevNode.data,
          text,
        },
      };
    });
  }, []);

  /**
   * Handle node drag start from NodesPanel
   */
  const handleNodeDragStart = (
    event: React.DragEvent,
    nodeType: string,
    nodeLabel: string
  ) => {
    event.dataTransfer.effectAllowed = 'move';
    event.dataTransfer.setData(
      'application/json',
      JSON.stringify({ nodeType, nodeLabel })
    );
  };

  /**
   * Handle node update from settings panel
   */
  const handleUpdateNode = useCallback((nodeId: string, data: any) => {
    setSelectedNode((prevNode) => {
      if (!prevNode || prevNode.id !== nodeId) return prevNode;
      return {
        ...prevNode,
        data,
      };
    });
  }, []);

  /**
   * Validate and save the flow
   * Rules:
   * - If there are multiple nodes (>1), check that not more than one node has empty target handles
   * - Error if more than one node has empty target handles
   */
  const handleSaveFlow = useCallback((nodes: Node[], edges: Edge[]) => {
    setSaveSuccess(false);
    setSaveError(null);

    // If only one or zero nodes, allow save
    if (nodes.length <= 1) {
      setSaveSuccess(true);
      console.log('Flow saved:', { nodes, edges });
      setTimeout(() => setSaveSuccess(false), 3000);
      return;
    }

    // Multiple nodes - validate target handles
    // A node has an empty target handle if no edge is connected to it

    const nodesWithEmptyTargets = nodes.filter((node) => {
      // Check if this node has any incoming edges
      const hasIncomingEdge = edges.some((edge) => edge.target === node.id);
      return !hasIncomingEdge;
    });

    // If more than one node has empty target handle, it's an error
    if (nodesWithEmptyTargets.length > 1) {
      setSaveError(
        `Error: Multiple nodes (${nodesWithEmptyTargets.length}) have no incoming connections. ` +
          `Please ensure all but one node has at least one incoming connection.`
      );
      return;
    }

    // Save successful
    setSaveSuccess(true);
    console.log('Flow saved successfully!');

    // Display flow data
    const flowData = {
      nodes: nodes.map((node) => ({
        id: node.id,
        type: node.type,
        data: node.data,
        position: node.position,
      })),
      edges: edges.map((edge) => ({
        id: edge.id,
        source: edge.source,
        target: edge.target,
        sourceHandle: edge.sourceHandle,
        targetHandle: edge.targetHandle,
      })),
    };

    console.log('Flow data:', JSON.stringify(flowData, null, 2));
    setTimeout(() => setSaveSuccess(false), 3000);
  }, []);

  /**
   * Register the save callback from FlowCanvas
   */
  const registerSaveCallback = useCallback(
    (callback: () => void) => {
      flowCanvasSaveRef.current = callback;
    },
    []
  );

  /**
   * Handle save button click
   */
  const handleSaveClick = useCallback(() => {
    if (flowCanvasSaveRef.current) {
      flowCanvasSaveRef.current();
    }
  }, []);

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Chatbot Flow Builder</h1>
        <p>Create conversation flows by connecting message nodes</p>
      </header>

      <div className="app-layout">
        {/* Left Panel - Nodes or Settings */}
        <aside className="left-panel">
          {selectedNode ? (
            <SettingsPanel
              selectedNode={selectedNode}
              onTextChange={handleTextChange}
            />
          ) : (
            <NodesPanel onNodeDragStart={handleNodeDragStart} />
          )}
        </aside>

        {/* Main Canvas */}
        <main className="main-content">
          <FlowCanvas
            onNodeSelect={handleNodeSelect}
            selectedNodeId={selectedNode?.id ?? null}
            selectedNode={selectedNode}
            onUpdateNode={handleUpdateNode}
            onSave={handleSaveFlow}
            onRegisterSaveCallback={registerSaveCallback}
          />
        </main>
      </div>

      {/* Footer with Save Button and Messages */}
      <footer className="app-footer">
        <div className="footer-content">
          {saveError && <div className="error-message">{saveError}</div>}
          {saveSuccess && (
            <div className="success-message">
              ✓ Flow saved successfully!
            </div>
          )}
          <button
            className="save-button"
            onClick={handleSaveClick}
          >
            Save Flow
          </button>
        </div>
      </footer>
    </div>
  );
}

export default App;
