import React, { useState } from "react";
import "./styles.css";

function TreeNode({
  node,
  selectedIds,
  toggleCheckbox,
  toggleFolder,
  expandedIds,
}) {
  const isFolder = node.type === "folder";
  const isExpanded = expandedIds.has(node.id);

  return (
    <div className={`node ${node.type}`} data-testid={`node-${node.id}`}>
      <div className="node-content">
        {isFolder && (
          <button
            onClick={() => toggleFolder(node.id)}
            data-testid={`toggle-${node.id}`}
          >
            {isExpanded ? "▼" : "▶"}
          </button>
        )}
        <input
          type="checkbox"
          checked={selectedIds.has(node.id)}
          onChange={() => toggleCheckbox(node, !selectedIds.has(node.id))}
          data-testid={`checkbox-${node.id}`}
        />
        <span>{node.name}</span>
      </div>
      {isFolder && isExpanded && node.children && (
        <div className="children">
          {node.children.map((child) => (
            <TreeNode
              key={child.id}
              node={child}
              selectedIds={selectedIds}
              toggleCheckbox={toggleCheckbox}
              toggleFolder={toggleFolder}
              expandedIds={expandedIds}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function TreeNavigation({ tree }) {
  // State for selectedIds and expandedIds
  const [selectedIds, setSelectedIds] = useState(new Set());
  const [expandedIds, setExpandedIds] = useState(new Set(["1"])); // Root expanded by default

  // Placeholder: Implement toggleFolder logic
  const toggleFolder = (id) => {
    // TODO: Implement folder expansion/collapse logic
    // Example: setExpandedIds((prev) => {...})
    const temp = new Set(expandedIds);
    if (expandedIds.has(id)) {
      temp.delete(id);
    }
    else {
      temp.add(id);
    }

    setExpandedIds(temp);
  };

  const toggleNodeAndChildren = (node, checked, selectedIds) => {
    if (checked) selectedIds.add(node.id);
    else selectedIds.delete(node.id);

    if (!node.children) return;

    node.children.forEach(child => toggleNodeAndChildren(child, checked, selectedIds));
  };


  const updateParentSelection = (nodes, selectedIds) => {
    nodes.forEach(node => {
      if (node.children && node.children.length > 0) {
        updateParentSelection(node.children, selectedIds);

        const allChildrenSelected = node.children.every(child =>
          selectedIds.has(child.id)
        );

        if (allChildrenSelected) selectedIds.add(node.id);
        else selectedIds.delete(node.id);
      }
    });
  };


  // Placeholder: Implement toggleCheckbox logic
  const toggleCheckbox = (node, checked) => {
    // TODO: Implement checkbox toggle logic
    // Example: setSelectedIds((prev) => {...})
    const selectedIdsCopy = new Set(selectedIds);

    // Step 1: toggle selected node + children
    toggleNodeAndChildren(node, checked, selectedIdsCopy);

    // Step 2: update parent status
    updateParentSelection(tree, selectedIdsCopy);

    setSelectedIds(selectedIdsCopy);
  };

  return (
    <div className="tree-container" data-testid="tree-container">
      <h1>Folder Navigation</h1>
      {tree.map((node) => (
        <TreeNode
          key={node.id}
          node={node}
          selectedIds={selectedIds}
          toggleCheckbox={toggleCheckbox}
          toggleFolder={toggleFolder}
          expandedIds={expandedIds}
        />
      ))}
    </div>
  );
}

export default TreeNavigation;
