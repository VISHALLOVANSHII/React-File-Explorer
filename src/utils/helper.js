export const findAndAddItem = (node, parentId, newItem) => {
  if (node.id === parentId) {
    return { ...node, children: [...(node.children || []), newItem] };
  }
  if (node.children) {
    return {
      ...node,
      children: node.children.map(child => findAndAddItem(child, parentId, newItem))
    };
  }
  return node;
};

export const findAndUpdateItem = (node, id, updatedProps) => {
  if (node.id === id) {
    return { ...node, ...updatedProps };
  }
  if (node.children) {
    return {
      ...node,
      children: node.children.map(child => findAndUpdateItem(child, id, updatedProps))
    };
  }
  return node;
};

export const findAndDeleteItem = (node, id) => {
  if (node.children) {
    const hasChild = node.children.some(child => child.id === id);
    if (hasChild) {
      return {
        ...node,
        children: node.children.filter(child => child.id !== id)
      };
    }
    return {
      ...node,
      children: node.children.map(child => findAndDeleteItem(child, id))
    };
  }
  return node;
};

// Phase 7: Deep extract a node from the tree to relocate it
export const extractNode = (node, targetId, extracted = { ref: null }) => {
  if (node.children) {
    const matchIndex = node.children.findIndex(child => child.id === targetId);
    if (matchIndex !== -1) {
      extracted.ref = node.children[matchIndex];
      const updatedChildren = node.children.filter(child => child.id !== targetId);
      return { ...node, children: updatedChildren };
    }
    return {
      ...node,
      children: node.children.map(child => extractNode(child, targetId, extracted))
    };
  }
  return node;
};

export const searchTree = (node, query, results = []) => {
  if (!query) return results;
  if (node.name.toLowerCase().includes(query.toLowerCase()) && node.id !== 'root') {
    results.push(node);
  }
  if (node.children) {
    node.children.forEach(child => searchTree(child, query, results));
  }
  return results;
};
