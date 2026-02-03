import { useState } from "react";
import './styles.css'

const CheckboxesData = [
  {
    id: 1,
    label: "Fruits",
    children: [
      { id: 2, label: "Apple" },
      { id: 3, label: "Banana" },
      {
        id: 4,
        label: "Citrus",
        children: [
          { id: 5, label: "Orange" },
          { id: 6, label: "Lemon" },
        ],
      },
    ],
  },
  {
    id: 7,
    label: "Vegetables",
    children: [
      { id: 8, label: "Carrot" },
      { id: 9, label: "Broccoli" },
    ],
  },
];

const deepCopy =(data) => JSON.parse(JSON.stringify(data));

const Checkboxes = ({ data, setData, srcData }) => {

  const updateNodeAndDescendants = (data,value,child=false) =>{
    return data.map((val)=> {

      if(val.id===value.id || child)
        {
          return {
            ...val,
            checked: value.isSelected,
            ...(val?.children?.length > 0 && { children: updateNodeAndDescendants(val.children, value, true) })
          }
        }

        // If the node isn't a match then it's child may be a match
        if (val.children?.length > 0) {
          return {
            ...val,
            children: updateNodeAndDescendants(val.children, value, false)
          };
        }

        return val;
    }
    )
  }

  const updateParent =(data) =>{
    return data.map((val)=>{
      if(val.children && val.children.length>0)
      {
        const children = updateParent(val.children);
        const isSelected = children.every((child)=> child.checked);
        return {
          ...val,
          checked: isSelected,
          children
        }
      }
      return val;
    }
  )
  }

  const handleUpdate = (data,value)=> {
    const treeData = deepCopy(data);

    // we need to update the current node and all it's decendats
    const updatedDescendants = updateNodeAndDescendants(treeData,value);
    const updatedTree = updateParent(updatedDescendants);
    setData(updatedTree);

  }
  

  const handleCheckBoxActions = (e) => {
    e.stopPropagation();
    if(e.target.dataset.checkbox)
    {
      handleUpdate(srcData,{
        id: Number(e.target.dataset.checkbox),
        isSelected: e.target.checked
      })
    }
  }

  return (
    <div className="checkbox-container" onClick={handleCheckBoxActions}>
      {
        data.map((val) => {
          if (val.children && val.children.length > 0) {
            return <div>
                <input data-checkbox={val.id} checked={val.checked||false} type="checkbox"></input>
                <label>{val.label}</label>
                <Checkboxes data={val.children} setData={setData} srcData={srcData} />
            </div>
          }

          return <div key={val.id}>
            <input data-checkbox={val.id} checked={val.checked||false}  type="checkbox"></input>
            <label>{val.label}</label>
          </div>
        })
      }
    </div>
  );
};

export default function NestedCheckbox() {
  const [data, setData] = useState(CheckboxesData);
  return (
    <div>
      <h2>Nested Checkbox</h2>
      <Checkboxes
        data={data}
        setData={setData}
        srcData={data}
      />
    </div>
  );
}
