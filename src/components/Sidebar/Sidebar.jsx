import React from 'react';
import { useSelector } from 'react-redux';
import TreeNode from '../TreeNode/TreeNode';
import Search from '../Search/Search';
import { searchTree } from '../../utils/helper';
import './Sidebar.css';

export default function Sidebar({ onRename, onDelete }) {
  const structure = useSelector(state => state.files.structure);
  const searchQuery = useSelector(state => state.files.searchQuery);
  const mobileSidebarOpen = useSelector(state => state.files.mobileSidebarOpen);

  const searchResults = searchTree(structure, searchQuery);
  const sidebarClass = "sidebar " + (mobileSidebarOpen ? "open" : "collapsed");

  return (
    <div className={sidebarClass}>
      <Search />
      <div className="tree-container">
        {searchQuery ? (
          <div className="search-results">
            <h4 className="results-heading">Matching Queries:</h4>
            {searchResults.length > 0 ? (
              searchResults.map(node => (
                <TreeNode key={node.id} node={node} onRename={onRename} onDelete={onDelete} />
              ))
            ) : (
              <p className="no-results">No records discovered.</p>
            )}
          </div>
        ) : (
          <TreeNode node={structure} onRename={onRename} onDelete={onDelete} />
        )}
      </div>
    </div>
  );
}
