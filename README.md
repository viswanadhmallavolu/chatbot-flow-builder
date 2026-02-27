# Chatbot Flow Builder

A modern, extensible chatbot flow builder application built with React and React Flow. This tool allows users to create conversation flows by connecting message nodes in an intuitive visual editor.

## Features

### 1. **Text Nodes**
- Display message content that can be edited
- Visual styling with gradient backgrounds
- Auto-updated character count

### 2. **Nodes Panel**
- Drag-and-drop interface for adding nodes to the canvas
- Extensible design for adding new node types in the future
- Currently supports: Message Node

### 3. **Flow Canvas**
- React Flow-based visual editor
- Pan and zoom capabilities
- Mini-map for navigation
- Grid background for alignment

### 4. **Edges (Connections)**
- Connect nodes to create flow sequences
- **Source Handle**: Only one outgoing edge per handle
- **Target Handle**: Multiple incoming edges supported

### 5. **Settings Panel**
- Edit selected node properties
- Real-time text input with character count
- Node ID display for reference
- Replaces Nodes Panel when a node is selected

### 6. **Save Validation**
- Validates flow integrity before saving
- Error handling for multi-node flows
- Visual feedback for success/error messages

## Installation

### Prerequisites
- Node.js 16+ and npm 8+

### Setup

1. **Install dependencies:**
```bash
npm install
```

2. **Start development server:**
```bash
npm run dev
```

The application will open at `http://localhost:3000`.

3. **Build for production:**
```bash
npm run build
```

## Project Structure

```
src/
├── components/
│   ├── FlowCanvas.tsx      # Main canvas component
│   ├── NodesPanel.tsx      # Available nodes panel
│   ├── SettingsPanel.tsx   # Node settings editor
│   └── TextNode.tsx        # Custom text node component
├── styles/
│   ├── App.css             # Main app styles
│   ├── FlowCanvas.css      # Canvas specific styles
│   ├── NodesPanel.css      # Nodes panel styles
│   ├── SettingsPanel.css   # Settings panel styles
│   └── TextNode.css        # Text node styles
├── types/
│   └── index.ts            # TypeScript interfaces
├── App.tsx                 # Main application component
└── main.tsx               # Entry point
```

## How to Use

### 1. **Adding Nodes**
- Drag a "Message" node from the Nodes Panel onto the canvas
- Position it anywhere on the canvas
- The node appears with a blue gradient background

### 2. **Editing Node Text**
- Click on any node to select it
- The Settings Panel appears on the left
- Edit the message text in the text area
- Character count updates in real-time

### 3. **Connecting Nodes**
- Hover over a node to see connection handles
- Click and drag from a source handle (bottom) to a target handle (top) of another node
- The connection creates an edge between nodes
- Source handles can only have one outgoing connection
- Target handles can have multiple incoming connections

### 4. **Saving the Flow**
- Click the "Save Flow" button in the footer
- For single node flows: Saves immediately
- For multi-node flows: Validates that at most one node has no incoming connections
- Success/error messages appear at the bottom

### Error Validation
According to the requirements, the save will show an error if:
- There are more than one node (>1)
- More than one node has empty target handles (no incoming edges)

## Code Architecture

### Component Communication Pattern

```
App (State Management)
├── FlowCanvas (Canvas & Nodes Logic)
│   └── TextNode (Custom Node Renderer)
├── NodesPanel (Drag-and-drop)
├── SettingsPanel (Edit Properties)
└── Save Handler (Validation & Persistence)
```

### Key Design Principles

1. **Extensibility**
   - `nodeTypes` object easily accommodates new node types
   - Settings Panel can be extended with conditional rendering for different node types
   - Nodes Panel data structure supports future node type additions

2. **Component Separation**
   - Each component has a single responsibility
   - Types are centralized for consistency
   - Styles are modular and component-specific

3. **State Management**
   - React Flow's hooks handle nodes and edges state
   - App component manages selected node and UI state
   - Callback pattern for parent-child communication

4. **Type Safety**
   - Full TypeScript support with strict mode
   - Interfaces for all data structures
   - Type-safe event handlers

## Technologies Used

- **React 18**: UI library
- **React Flow**: Flow diagram library
- **TypeScript**: Type safety and developer experience
- **Vite**: Fast build tool and dev server
- **CSS3**: Styling with gradients and animations

## Deployment Link : https://chatbot-flow-builder-sandy.vercel.app/

## Future Extensibility

The codebase is designed to easily support:

1. **New Node Types**
   - Add new node type to `availableNodes` in NodesPanel
   - Create new component extending the node pattern
   - Add type to `nodeTypes` in FlowCanvas
   - Extend SettingsPanel with conditional rendering

2. **New Features**
   - Advanced validation rules
   - Flow templates
   - Export/import flows (JSON)
   - Undo/redo functionality
   - Node groups and comments
   - Custom styling per node type

3. **Example: Adding a Condition Node**
   ```typescript
   // In NodesPanel.tsx - add to availableNodes:
   {
     id: 'condition-node',
     label: 'Condition',
     type: 'conditionNode',
   }

   // Create ConditionNode.tsx component
   // Add to nodeTypes in FlowCanvas.tsx
   // Extend SettingsPanel with condition logic
   ```

## Development Guidelines

### Adding Code Comments
- Use single-line comments for inline explanations
- Use block comments for component descriptions
- Explain "why" rather than "what" when not obvious

### Naming Conventions
- Components: PascalCase (TextNode, FlowCanvas)
- Functions: camelCase (handleNodeSelect, onNodeDragStart)
- Constants: UPPER_CASE (only for true constants)
- CSS classes: kebab-case (text-node, nodes-panel)

### CSS Best Practices
- Use CSS variables for colors and spacing
- Group related styles together
- Include hover/active states
- Ensure mobile responsiveness

## License

This project is part of the BiteSpeed Frontend Task.

## Support

For issues or questions about the implementation, refer to the inline code comments and component documentation.
