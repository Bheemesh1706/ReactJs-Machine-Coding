import React from "react";
import TreeNavigation from "./TreeNavigation";

const initialTree = [
  {
    id: "1",
    name: "Root",
    type: "folder",
    children: [
      { id: "2", name: "File1.txt", type: "file" },
      {
        id: "3",
        name: "Folder1",
        type: "folder",
        children: [{ id: "4", name: "File2.txt", type: "file" }],
      },
    ],
  },
];

export default function App() {
  return <TreeNavigation tree={initialTree} />;
}
