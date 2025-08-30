import React, { useState } from "react";
import { FaTrashCan } from "react-icons/fa6";
import { FaEdit } from "react-icons/fa";

const TodoApp = () => {
  let [items, setItems] = useState([
    { id: 1, label: "html&css", checked: true },
    { id: 2, label: "javascript", checked: true },
    { id: 3, label: "React.js", checked: false },
  ]);

  let [newitem, setnewitem] = useState("");

  let [Isediting, setIsediting] = useState(false);

  let [currentelId,setcurrentelId] = useState(null);



  let handleChecked = (id) => {
    let newlistitems = items.map((item) => {
      //conditional redring & turnary operator
      return item.id === id ? { ...item, checked: !item.checked } : item;
    });
    setItems(newlistitems);
  };


  let handleupdate = (id) => {
    let Listitem = items.find(item=> item.id == id)
    setnewitem(Listitem.label) 
    setIsediting(true);
    setcurrentelId(id)
  };

  //handledelete=> 3
  // items => 3 !== 3 => false
  // true => push newItems

  let handleDelete = (id) => {
    let newItems = items
      .filter((item) => item.id !== id)
      .map((item, index) => {
        return { ...item, id : index+1};
      });
    setItems(newItems);
  };

  let handleAddorsave = ()=>{
    if(Isediting){
      let NewListItems = items.map((item)=>{
        return item.id === currentelId? {...item,label:newitem} : item
      })
      setItems(NewListItems)
      setnewitem(" ")
      setIsediting(false)
    }

    else{
      setItems([ ...items, {id : items.length+1, label : newitem, checked:false}, ] )
      setnewitem(" ")
      setIsediting(false)
    }
  };

  return (
    <main>
      {/* <Shop/>  */}
      <div>
        <input
          type="text"
          value={newitem}
          placeholder="Enter a new item"
          onChange={(e) => {
            setnewitem(e.target.value);
          }}
        />
        <button onClick={handleAddorsave}>{Isediting ? "save" : "Add"}</button>
      </div>
      <ul>
        {items.map((item) => {
          return (
            <li key={item.id} className="item">
              <input
                type="checkbox"
                checked={item.checked}
                onChange={() => handleChecked(item.id)}
              /> 
              <label>{item.label}</label>
              <FaEdit
                role="button"
                tabIndex={0}
                className="edit"
                onClick={()=> handleupdate(item.id)}
              />
              <FaTrashCan
                role="button"
                tabIndex={0}
                onClick={() => handleDelete(item.id)}
              />
            </li>
          );
        })}
      </ul>
    </main>
  );
};

export default TodoApp
