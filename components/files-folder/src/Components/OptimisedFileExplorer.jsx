import { useState, useCallback } from "react";
import FileAndFolder from "./FileAndFolder.jsx";

const initialData = [
  {
    id: 1,
    name: "public",
    isFolder: true,
    children: [{ id: 2, name: "index.html", isFolder: false }],
  },
  {
    id: 3,
    name: "src",
    isFolder: true,
    children: [
      { id: 4, name: "App.js", isFolder: false },
      { id: 5, name: "index.js", isFolder: false },
      {
        id: 8,
        name: "folder2",
        isFolder: true,
        children: [{ id: 7, name: "index.html", isFolder: false }],
      },
    ],
  },
  { id: 6, name: "package.json", isFolder: false },
];


// ----------------------
// RECURSIVE UPDATE LOGIC
// ----------------------

/**
 * Recursively deletes an id from file-tree.
 * Returns: [updatedTree, deleted:boolean]
 */
const deleteNode = (tree, targetId) => {
  let deleted = false;

  const result = tree
    .map((item) => {
      if (item.id === targetId) {
        deleted = true;
        return null;
      }

      if (item.isFolder && item.children?.length) {
        const [updatedChildren, childDeleted] = deleteNode(
          item.children,
          targetId
        );
        if (childDeleted) deleted = true;

        return { ...item, children: updatedChildren };
      }

      return item;
    })
    .filter(Boolean);

  return [result, deleted];
};


/**
 * Recursively adds node to the correct folder.
 */
const addNode = (tree, parentId, newNode) => {
  return tree.map((item) => {
    if (item.id === parentId) {
      return {
        ...item,
        children: [...(item.children || []), newNode],
      };
    }

    if (item.isFolder && item.children?.length) {
      return {
        ...item,
        children: addNode(item.children, parentId, newNode),
      };
    }

    return item;
  });
};



export default function FileExplorer() {
  const [data, setData] = useState(initialData);
  const [idCounter, setIdCounter] = useState(9);
  const [pendingAdd, setPendingAdd] = useState(null); // {type, id}

  // ----------------------
  // ACTION HANDLERS
  // ----------------------

  const handleActions = useCallback((e, id) => {
    e.stopPropagation();
    const action = e.currentTarget.dataset.action;

    if (action === "add-folder" || action === "add-file") {
      setPendingAdd({
        type: action === "add-folder" ? "Folder" : "File",
        id,
      });
    }

    if (action === "delete") {
      const [updatedTree] = deleteNode(data, id);
      setData(updatedTree);
    }
  }, [data]);


  const handleSave = () => {
    const input = document.getElementById("input-value").value;

    const newId = idCounter + 1;
    const newNode = {
      id: newId,
      name: input,
      isFolder: pendingAdd.type === "Folder",
      children: pendingAdd.type === "Folder" ? [] : undefined,
    };

    setData((prev) => addNode(prev, pendingAdd.id, newNode));
    setIdCounter(newId);
    setPendingAdd(null);
  };

  return (
    <div>
      <h2>File Explorer</h2>

      <FileAndFolder data={data} handleActions={handleActions} />

      {pendingAdd && (
        <div>
          <label>Enter {pendingAdd.type} name </label>
          <input id="input-value" />
          <section>
            <button onClick={handleSave}>Save</button>
            <button onClick={() => setPendingAdd(null)}>Cancel</button>
          </section>
        </div>
      )}
    </div>
  );
}
