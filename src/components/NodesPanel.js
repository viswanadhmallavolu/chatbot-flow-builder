import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import '../styles/NodesPanel.css';
/**
 * NodesPanel Component
 * Displays available node types that can be dragged onto the canvas
 * Extensible design allows for easy addition of new node types in the future
 */
const NodesPanel = ({ onNodeDragStart }) => {
    // List of available node types - easily extensible for new node types
    const availableNodes = [
        {
            id: 'text-node',
            label: 'Message',
            type: 'textNode',
        },
        // Future node types can be added here:
        // { id: 'condition-node', label: 'Condition', type: 'conditionNode' },
        // { id: 'action-node', label: 'Action', type: 'actionNode' },
    ];
    return (_jsxs("div", { className: "nodes-panel", children: [_jsx("h3", { children: "Nodes" }), _jsx("div", { className: "nodes-list", children: availableNodes.map((node) => (_jsxs("div", { className: "node-item", draggable: true, onDragStart: (event) => onNodeDragStart(event, node.type, node.label), children: [_jsx("span", { className: "node-icon", children: "\uD83D\uDCDD" }), _jsx("span", { className: "node-name", children: node.label })] }, node.id))) })] }));
};
export default NodesPanel;
