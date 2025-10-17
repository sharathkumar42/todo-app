import React, { useState } from 'react'
import { FaTrashCan } from "react-icons/fa6";
import { FaEdit } from "react-icons/fa";
import { CiSaveDown2 } from "react-icons/ci";
import { IoIosAddCircle } from "react-icons/io";

const Content = () => {

  let [items, setItems] = useState([
    {id: 1, label: "Html & CSS", checked: true},
    {id: 2, label: "JavaScript", checked: true},
    {id: 3, label: "React", checked: false}
  ]);

  let [newItem, setNewItem] = useState("");
  let [isEditing, setIsEditing] = useState(false);
  let [currentEleId, setCurrentEleId] = useState(null);
  
  let handleChecked = (id) => {
      let newListItems = items.map((item) => {return item.id === id ? {...item, checked: !item.checked} : item});
      setItems(newListItems);
  }

  let handleAddorSaveItem = () => {
    if(isEditing){
      let newListItems = items.map((item) => {return item.id === currentEleId ? {...item, label: newItem} : item});
      setItems(newListItems);
      setIsEditing(false);
      setNewItem("");
      setCurrentEleId(null);
    }
    else{
      setItems([...items, {id: items.length + 1, label: newItem, checked: false}]);
      setNewItem("");
    }
  }

  let handleUpdate = (id) => {
    let listItem = items.find((item) => item.id === id);
    setNewItem(listItem.label);
    setIsEditing(true);
    setCurrentEleId(id);
  }

  let handleDelete = (id) => {
    let newListItems = items.filter((item) => item.id !== id).map((item, index) => {return {...item, id: index + 1}});
    setItems(newListItems);
  }

  return (
    <main>
      <div>
        <input type="text" value={newItem} placeholder='Add New Item' onChange={(e) => {setNewItem(e.target.value);
        }}/>
        <button onClick={handleAddorSaveItem}>{ isEditing ? <CiSaveDown2 color='green'/> : <IoIosAddCircle color='blue'/>}</button>
      </div>
      <ul>
        {
          items.map((item) => {
            return (
              <li key={item.id} className='item'>
                <input type="checkbox" checked={item.checked} onChange={() => {handleChecked(item.id)}}/>
                <label>{item.label}</label>
                <FaEdit id="edit" role='button' tabIndex={0} onClick={() => handleUpdate(item.id)}/>
                <FaTrashCan id="delete" role='button' tabIndex={0}onClick={() => {handleDelete(item.id)}}/>
              </li>
            )
          })
        }
      </ul>
    </main>
  );
};

export default Content