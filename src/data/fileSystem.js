export const initialFileSystem = {
  id: "root",
  name: "Root Workspace",
  type: "folder",
  isOpen: true,
  children: [
    {
      id: "src-folder-123",
      name: "src",
      type: "folder",
      isOpen: true,
      children: [
        {
          id: "app-file-idx",
          name: "App.jsx",
          type: "file",
          content:
            "import React from 'react';\nimport Sidebar from './components/Sidebar/Sidebar';\n\nexport default function App() {\n  return <div>Workspace Active</div>;\n}",
        },
        {
          id: "css-file-idx",
          name: "index.css",
          type: "file",
          content:
            "body { margin: 0; background-color: #f4f6f9; font-family: sans-serif; }",
        },
      ],
    },
    {
      id: "pkg-json-idx",
      name: "package.json",
      type: "file",
      content:
        '{\n  "name": "react-file-explorer",\n  "version": "1.0.0",\n  "private": true\n}',
    },
  ],
};
