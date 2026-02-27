import React, { useCallback, useState, useEffect, useMemo } from 'react';
import ReactFlow, {
  Node,
  Edge,
  Connection,
  useNodesState,
  useEdgesState,
  addEdge,
  MiniMap,
  Controls,
  Background,
} from 'reactflow';
import TextNode from './TextNode';
import '../styles/FlowCanvas.css';

interface FlowCanvasProps {
  onNodeSelect: (node: Node) => void;
  selectedNodeId: string | null;
  onSave: (nodes: Node[], edges: Edge[]) => void;
  onRegisterSaveCallback: (callback: () => void) => void;
  selectedNode: Node | null;
  onUpdateNode: (nodeId: string, data: any) => void;
}

/**
 * FlowCanvas Component
 * Main canvas where nodes are rendered and edges are created
 * Handles drag-and-drop, node creation, and edge validation
 */
const FlowCanvas: React.FC<FlowCanvasProps> = ({
  onNodeSelect,
  selectedNodeId,
  onSave,
  onRegisterSaveCallback,
  selectedNode,
  onUpdateNode,
}) => {
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  const [draggedNodeType, setDraggedNodeType] = useState<string | null>(null);
  const [draggedNodeLabel, setDraggedNodeLabel] = useState<string | null>(null);

  // Memoize nodeTypes to prevent React Flow warnings
  const nodeTypes = useMemo(
    () => ({
      textNode: TextNode,
    }),
    []
  );

  /**
   * Sync selectedNode changes back to the canvas nodes
   */
  useEffect(() => {
    if (selectedNode) {
      setNodes((nds) =>
        nds.map((node) =>
          node.id === selectedNode.id
            ? {
                ...node,
                data: selectedNode.data,
              }
            : node
        )
      );
    }
  }, [selectedNode, setNodes]);

  /**
   * Register save callback with parent component
   */
  useEffect(() => {
    onRegisterSaveCallback(() => {
      onSave(nodes, edges);
    });
  }, [nodes, edges, onSave, onRegisterSaveCallback]);

  /**
   * Handle connection between nodes
   * Enforces rule: Source handle can only have one outgoing edge
   * Target handle can have multiple incoming edges
   */
  const handleConnect = useCallback(
    (connection: Connection) => {
      // Check if source handle already has an edge
      const sourceHandleEdges = edges.filter(
        (edge) =>
          edge.source === connection.source &&
          edge.sourceHandle === connection.sourceHandle
      );

      // Allow connection only if source handle has no existing edge
      if (sourceHandleEdges.length === 0) {
        setEdges((eds) => addEdge(connection, eds));
      } else {
        alert('Source handle can only have one outgoing connection');
      }
    },
    [edges, setEdges]
  );

  /**
   * Handle node click - select the node
   */
  const handleNodeClick = useCallback(
    (_event: React.MouseEvent, node: Node) => {
      onNodeSelect(node);
    },
    [onNodeSelect]
  );

  /**
   * Handle drag over canvas
   */
  const handleDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  /**
   * Handle drop - create new node
   */
  const handleDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault();

      // Try to get drag data from dataTransfer
      let nodeType = draggedNodeType;
      let nodeLabel = draggedNodeLabel;

      // If not in state, try to get from dataTransfer
      if (!nodeType || !nodeLabel) {
        try {
          const data = JSON.parse(
            event.dataTransfer.getData('application/json')
          );
          nodeType = data.nodeType;
          nodeLabel = data.nodeLabel;
        } catch (e) {
          console.error('Failed to parse drag data');
          return;
        }
      }

      if (!nodeType || !nodeLabel) return;

      // Get canvas position relative to viewport
      const reactFlowBounds = event.currentTarget.getBoundingClientRect();
      const x = event.clientX - reactFlowBounds.left;
      const y = event.clientY - reactFlowBounds.top;

      // Create new node
      const newNode: Node = {
        id: `${nodeType}-${Date.now()}`,
        type: nodeType,
        position: { x, y },
        data: {
          label: nodeLabel,
          text: '',
        },
      };

      setNodes((nds) => [...nds, newNode]);
      setDraggedNodeType(null);
      setDraggedNodeLabel(null);
    },
    [draggedNodeType, draggedNodeLabel, setNodes]
  );

  /**
   * Handle node drag start from panel
   */
  const handleNodeDragStart = (
    event: React.DragEvent,
    nodeType: string,
    nodeLabel: string
  ) => {
    setDraggedNodeType(nodeType);
    setDraggedNodeLabel(nodeLabel);
    event.dataTransfer.effectAllowed = 'move';
  };

  // Expose handleNodeDragStart through window for NodesPanel
  React.useEffect(() => {
    (window as any).handleNodeDragStart = handleNodeDragStart;
  }, [handleNodeDragStart]);

  return (
    <div className="flow-canvas-container">
      <ReactFlow
        nodes={nodes.map((node) => ({
          ...node,
          selected: node.id === selectedNodeId,
        }))}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={handleConnect}
        onNodeClick={handleNodeClick}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        nodeTypes={nodeTypes}
        fitView
      >
        <Background />
        <Controls />
        <MiniMap />
      </ReactFlow>
    </div>
  );
};

export default FlowCanvas;
