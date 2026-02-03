import { MdExpandLess, MdExpandMore, MdDeleteOutline } from "react-icons/md";
import { FiFolderPlus } from "react-icons/fi";
import { AiOutlineFileAdd } from "react-icons/ai";
import { useState } from "react";

const FileAndFolder = ({ data, setData,handleActions }) => {
 
  const [isFolderOpen,setFolderOpen] = useState({});


  const handleFolderOpen= (folderId) =>{
    setFolderOpen((prev)=>({
      ...prev,
      [folderId]: !prev?.[folderId]
    })); // Always put keys in [] and don't use !!
  };


  const Actions = ({isFolder=flase,onClick}) => <div onClick={onClick}>
  {isFolder && <button  data-action="add-folder" ><FiFolderPlus/></button>}
  {isFolder && <button data-action="add-file"><AiOutlineFileAdd/></button>}
  <button data-action="delete"><MdDeleteOutline/></button>
</div>;

  return (
    <div className="folder-container">
      {
      data?.map((val)=>
      <span>
       {val?.isFolder && <button onClick={()=>handleFolderOpen(val.id)}>
          {isFolderOpen[val.id] ? <MdExpandLess/>:<MdExpandMore/>}
        </button>
       }
        {val.name}
        <Actions isFolder={val?.isFolder} onClick={(e)=>handleActions(e,val?.id)}/>
        {
           val?.isFolder && isFolderOpen[val.id] && <div style={{
            marginLeft: "10px"
          }}>
              <FileAndFolder data={val?.children || []} setData={setData}  handleActions={handleActions}/>
          </div>
        }
      </span>
      )
      }
    </div>
  );
};

export default FileAndFolder;
