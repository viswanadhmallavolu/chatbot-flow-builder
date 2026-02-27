import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Handle, Position } from 'reactflow';
import '../styles/TextNode.css';
/**
 * TextNode Component
 * Renders a text message node with:
 * - A target handle (top) that can accept multiple incoming edges
 * - A source handle (bottom) that can only have one outgoing edge
 * - Displays the text content of the node
 */
const TextNode = ({ data, isSelected }) => {
    return (_jsxs("div", { className: `text-node ${isSelected ? 'selected' : ''}`, style: { pointerEvents: 'auto' }, children: [_jsx(Handle, { type: "target", position: Position.Top, className: "handle target-handle" }), _jsxs("div", { className: "node-content", style: { pointerEvents: 'auto' }, children: [_jsx("div", { className: "node-label", children: data.label }), _jsx("div", { className: "node-text", children: data.text || 'Empty message' })] }), _jsx(Handle, { type: "source", position: Position.Bottom, className: "handle source-handle" })] }));
};
export default TextNode;
