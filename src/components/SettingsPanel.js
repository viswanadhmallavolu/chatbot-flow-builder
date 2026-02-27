import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import '../styles/SettingsPanel.css';
/**
 * SettingsPanel Component
 * Displays when a node is selected
 * Allows editing of node properties (text content for TextNode)
 * Extensible to support different node types and their properties
 */
const SettingsPanel = ({ selectedNode, onTextChange, }) => {
    if (!selectedNode) {
        return (_jsx("div", { className: "settings-panel empty", children: _jsx("p", { children: "Select a node to edit" }) }));
    }
    return (_jsxs("div", { className: "settings-panel", children: [_jsx("h3", { children: "Settings" }), _jsxs("div", { className: "node-id", children: [_jsx("label", { children: "Node ID:" }), _jsx("span", { className: "id-value", children: selectedNode.id })] }), _jsxs("div", { className: "form-group", children: [_jsx("label", { htmlFor: "node-text", children: "Message Text:" }), _jsx("textarea", { id: "node-text", className: "text-input", value: selectedNode.data.text, onChange: (e) => onTextChange(e.target.value), placeholder: "Enter message text here..." })] }), _jsxs("div", { className: "form-group", children: [_jsx("label", { children: "Character Count:" }), _jsx("span", { className: "char-count", children: selectedNode.data.text.length })] })] }));
};
export default SettingsPanel;
