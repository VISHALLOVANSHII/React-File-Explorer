import { createSlice } from '@reduxjs/toolkit';
import { initialFileSystem } from '../data/fileSystem';
import { findAndAddItem, findAndUpdateItem, findAndDeleteItem, extractNode } from '../utils/helper';

export const fileSlice = createSlice({
  name: 'files',
  initialState: {
    structure: initialFileSystem,
    activeFile: null,
    currentFolderId: 'root',
    searchQuery: '',
    mobileSidebarOpen: true
  },
  reducers: {
    toggleFolder: (state, action) => {
      const folder = action.payload;
      state.structure = findAndUpdateItem(state.structure, folder.id, { isOpen: !folder.isOpen });
    },
    selectFile: (state, action) => {
      state.activeFile = action.payload;
    },
    setCurrentFolder: (state, action) => {
      state.currentFolderId = action.payload;
    },
    addItem: (state, action) => {
      const { parentId, name, type } = action.payload;
      const newItem = {
        id: 'node-' + Date.now().toString(),
        name: name,
        type: type,
        ...(type === 'folder' ? { isOpen: false, children: [] } : { content: '// Code for ' + name })
      };
      state.structure = findAndAddItem(state.structure, parentId, newItem);
    },
    renameItem: (state, action) => {
      const { id, newName } = action.payload;
      state.structure = findAndUpdateItem(state.structure, id, { name: newName });
      if (state.activeFile && state.activeFile.id === id) {
        state.activeFile.name = newName;
      }
    },
    deleteItem: (state, action) => {
      const id = action.payload;
      state.structure = findAndDeleteItem(state.structure, id);
      if (state.activeFile && state.activeFile.id === id) {
        state.activeFile = null;
      }
    },
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload;
    },
    toggleMobileSidebar: (state) => {
      state.mobileSidebarOpen = !state.mobileSidebarOpen;
    },
    moveNode: (state, action) => {
      const { nodeId, targetFolderId } = action.payload;
      if (nodeId === targetFolderId) return;
      let container = { ref: null };
      let strippedStructure = extractNode(state.structure, nodeId, container);
      
      if (container.ref) {
        state.structure = findAndAddItem(strippedStructure, targetFolderId, container.ref);
      }
    },
    // NAYA ACTION: Content update karne ke liye
    updateFileContent: (state, action) => {
      const { id, content } = action.payload;
      state.structure = findAndUpdateItem(state.structure, id, { content: content });
      if (state.activeFile && state.activeFile.id === id) {
        state.activeFile.content = content;
      }
    }
  }
});

export const { 
  toggleFolder, selectFile, setCurrentFolder, 
  addItem, renameItem, deleteItem, 
  setSearchQuery, toggleMobileSidebar, moveNode, updateFileContent 
} = fileSlice.actions;

export default fileSlice.reducer;
