import "./index.css";
import Form from "./component/Form";
import Logo from "./component/Logo";
import PackingList from "./component/PackingList";
import State from "./component/State";
import Item from "./component/Item";
import { useState } from "react";

function App() {

const[items,setItems]  = useState([])


  const handleItems  = (item) =>{
   setItems((items) =>[...items,item])
  }

  const handleDeleteItems = (id) =>{
   setItems((item) => item.filter((item) =>item.id !==id))

  } 

  const handleOnToggle = (id) =>{
     setItems((items) =>items.map((item) =>
        item.id ==id ? {...item,packed : !item.packed}
     :item
    
    ))
  }

  return (
    <>
      <Logo />
      <Form onHandleevent={handleItems} />
      <PackingList items={items}  onDeleteItem={handleDeleteItems} onhandleToggle={handleOnToggle}/>
      
      <State />
    </>
  );
}

export default App;
