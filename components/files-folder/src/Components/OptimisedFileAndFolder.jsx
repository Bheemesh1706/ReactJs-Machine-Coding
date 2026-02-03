import { MdExpandLess, MdExpandMore, MdDeleteOutline } from "react-icons/md";
import { FiFolderPlus } from "react-icons/fi";
import { AiOutlineFileAdd } from "react-icons/ai";
import { useState } from "react";


// Extract actions to avoid recreation on each render
const Actions = ({ isFolder, onClick }) => (
  <div className="actions">
    {isFolder && (
      <>
        <button data-action="add-folder" onClick={onClick}>
          <FiFolderPlus />
        </button>
        <button data-action="add-file" onClick={onClick}>
          <AiOutlineFileAdd />
        </button>
      </>
    )}
    <button data-action="delete" onClick={onClick}>
      <MdDeleteOutline />
    </button>
  </div>
);


const FileAndFolder = ({ data, handleActions }) => {
  const [open, setOpen] = useState({});

  const toggleFolder = (id) =>
    setOpen((prev) => ({ ...prev, [id]: !prev[id] }));

  return (
    <div>
      {data.map((item) => (
        <div key={item.id} className="node">
          {item.isFolder && (
            <button onClick={() => toggleFolder(item.id)}>
              {open[item.id] ? <MdExpandLess /> : <MdExpandMore />}
            </button>
          )}

          {item.name}

          <Actions
            isFolder={item.isFolder}
            onClick={(e) => handleActions(e, item.id)}
          />

          {item.isFolder && open[item.id] && (
            <div style={{ marginLeft: 12 }}>
              <FileAndFolder
                data={item.children || []}
                handleActions={handleActions}
              />
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default FileAndFolder;
