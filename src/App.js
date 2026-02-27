import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useCallback, useRef } from 'react';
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
    const [selectedNode, setSelectedNode] = useState(null);
    const [saveSuccess, setSaveSuccess] = useState(false);
    const [saveError, setSaveError] = useState(null);
    // Reference to store the save callback from FlowCanvas
    const flowCanvasSaveRef = useRef();
    /**
     * Handle node selection from canvas
     */
    const handleNodeSelect = useCallback((node) => {
        setSelectedNode(node);
        setSaveError(null);
    }, []);
    /**
     * Handle text change in settings panel
     */
    const handleTextChange = useCallback((text) => {
        setSelectedNode((prevNode) => {
            if (!prevNode)
                return null;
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
    const handleNodeDragStart = (event, nodeType, nodeLabel) => {
        event.dataTransfer.effectAllowed = 'move';
        event.dataTransfer.setData('application/json', JSON.stringify({ nodeType, nodeLabel }));
    };
    /**
     * Handle node update from settings panel
     */
    const handleUpdateNode = useCallback((nodeId, data) => {
        setSelectedNode((prevNode) => {
            if (!prevNode || prevNode.id !== nodeId)
                return prevNode;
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
    const handleSaveFlow = useCallback((nodes, edges) => {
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
            setSaveError(`Error: Multiple nodes (${nodesWithEmptyTargets.length}) have no incoming connections. ` +
                `Please ensure all but one node has at least one incoming connection.`);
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
    const registerSaveCallback = useCallback((callback) => {
        flowCanvasSaveRef.current = callback;
    }, []);
    /**
     * Handle save button click
     */
    const handleSaveClick = useCallback(() => {
        if (flowCanvasSaveRef.current) {
            flowCanvasSaveRef.current();
        }
    }, []);
    return (_jsxs("div", { className: "app-container", children: [_jsxs("header", { className: "app-header", children: [_jsx("h1", { children: "Chatbot Flow Builder" }), _jsx("p", { children: "Create conversation flows by connecting message nodes" })] }), _jsxs("div", { className: "app-layout", children: [_jsx("aside", { className: "left-panel", children: selectedNode ? (_jsx(SettingsPanel, { selectedNode: selectedNode, onTextChange: handleTextChange })) : (_jsx(NodesPanel, { onNodeDragStart: handleNodeDragStart })) }), _jsx("main", { className: "main-content", children: _jsx(FlowCanvas, { onNodeSelect: handleNodeSelect, selectedNodeId: selectedNode?.id ?? null, selectedNode: selectedNode, onUpdateNode: handleUpdateNode, onSave: handleSaveFlow, onRegisterSaveCallback: registerSaveCallback }) })] }), _jsx("footer", { className: "app-footer", children: _jsxs("div", { className: "footer-content", children: [saveError && _jsx("div", { className: "error-message", children: saveError }), saveSuccess && (_jsx("div", { className: "success-message", children: "\u2713 Flow saved successfully!" })), _jsx("button", { className: "save-button", onClick: handleSaveClick, children: "Save Flow" })] }) })] }));
}
export default App;
