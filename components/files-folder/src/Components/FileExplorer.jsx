import { useState } from "react";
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
      { id: 8, name: "folder2", isFolder: true, children: [{ id: 7, name: "index.html", isFolder: false }]}
    ],
  },
  { id: 6, name: "package.json", isFolder: false },
];

const deepCopy = (val) => JSON.parse(JSON.stringify(val));

export default function FileExplorer() {
  const [data, setData] = useState(initialData);
  const [addTypeAndId,setAddTypeAndId] = useState(null);
  const [idCounter, setIdCounter] = useState(9);
  

  const handleUpdate = (data, value, mode = "add") => {
    // Delete
    if (mode === "delete") 
    {
      return data
      .filter(item => item.id !== value.id)
      .map(item => {
        if (item.isFolder && item.children?.length) {
          return {
            ...item,
            children: handleUpdate(item.children, value, mode),
          };
        }
        return item;
      });;
    }
  
    // ADD 
    if(mode === 'add')
    {
    return data.map((item) => {
      if (item.id === value.id) {
        const newChild = {
          id: idCounter + 1,
          name: value.name,
          isFolder: value.type === "Folder",
          ...(value.type === "Folder" ? { children: [] } : {}),
        };
        setIdCounter((prev) => prev + 1);
  
        return {
          ...item,
          children: item.children
            ? [...item.children, newChild]
            : [newChild],
        };
      } else if (item.isFolder && item.children?.length > 0) {
        return {
          ...item,
          children: handleUpdate(item.children, value, mode),
        };
      }
      return item;
    });}
  };
  

  const handleActions = (e,folderId) => {
    // Prevent event bubbling if needed
    e.stopPropagation();
  
    // Capture the ID of the clicked button
    const id = e.target.getAttribute('data-action');
  
    console.log(id)
    // Example handling
    if (id === "add-folder") {
      setAddTypeAndId({
        type: "Folder",
        id: folderId
      })
    } else if (id === "add-file") {
      setAddTypeAndId({
        type: "File",
        id: folderId
      })
    } else if (id === "delete") {
      const temp = deepCopy(data);
      const updatedData = handleUpdate(temp,{
        id: folderId,
      },"delete");
      setData([...updatedData]);
    }
  };

  const handleSave = () =>{
    const inputEle = document.getElementById("input-value")

    const temp = deepCopy(data);
 
    const updatedData =  handleUpdate(temp,{
      ...addTypeAndId,
      name: inputEle.value
    },'add');
    setData([...updatedData]);
    setAddTypeAndId(null)

  }
  const handleCancle = () =>{
    setAddTypeAndId(null)
  }
  
  return (
    <div>
      <h2>File Explorer</h2>
      <FileAndFolder data={data} setData={setData} handleActions={handleActions}/>
      {!!addTypeAndId && <div>
        <label>Enter {addTypeAndId?.type} name </label>
        <input id="input-value"/>
        <section>
            <button onClick={handleSave}>Save</button>
            <button onClick={handleCancle}>Cancle</button>
        </section>
      </div>
      }
    </div>
  );
}
