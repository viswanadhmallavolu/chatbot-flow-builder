// Interface for Text Node data
export interface TextNodeData {
  label: string;
  text: string;
}

// Interface for Node type
export interface CustomNode {
  id: string;
  type: string;
  data: TextNodeData;
  position: { x: number; y: number };
}
