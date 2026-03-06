import { useState } from "react";
import Item from "./Item";

  const initialItems = [
    {
      id: 1,
      description: "passports",
      quantity: 2,
      packed: false,
    },
    {
      id: 2,
      description: "Socks",
      quantity: 3,
      packed: true,
    },
  ];

const PackingList = ({items,onDeleteItem,onhandleToggle}) => {

  const[sortBy,setSortBy] = useState("input")
  let sortedByitem ;
  if(sortedByitem ==="input") sortedByitem   = items
  return (
    <div className="list">

    <ul>
   {sortedByitem.map(item =>{
     return <Item item ={item} onDeleteItem ={onDeleteItem} key={item.id} onhandleToggle={onhandleToggle}/>
   })}
    </ul>
   <div>
    <select value={sortBy} onChange={e=>setSortBy(e.target.value)}>
      <option value='input'>sort by input order</option>
      <option value='description'>sort by description order</option>
      <option value='packed'>sort by packed order</option>
    </select>
   </div>
    </div>
  );
};

export default PackingList;
