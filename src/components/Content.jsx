// import React, { useState } from 'react'
// import styled from 'styled-components'
// import CounterApp from './CounterApp'

import React, { useState, useEffect } from 'react';

const Content = () => {
  let [items, setItems] = useState([]);
  let [newItem, setNewItem] = useState("");
  let [isEditing, setIsEditing] = useState(false);
  let [currentEleId, setCurrentEleId] = useState(null);

  // Load from localStorage (once on mount)
  useEffect(() => {
    const storedItems = JSON.parse(localStorage.getItem("todoItems"));
    if (storedItems) setItems(storedItems);
  }, []);

  // Save to localStorage whenever items change
  useEffect(() => {
    if (items.length > 0) {
      localStorage.setItem("todoItems", JSON.stringify(items));
    } else {
      localStorage.removeItem("todoItems");
    }
  }, [items]);

  // Toggle checkbox
  let handleChecked = (id) => {
    let newListItems = items.map((item) =>
      item.id === id ? { ...item, checked: !item.checked } : item
    );
    setItems(newListItems);
  };

  // Add new or Save edited
  let handleAddorSaveItem = () => {
    if (!newItem.trim()) return; // prevent empty

    if (isEditing) {
      let newListItems = items.map((item) =>
        item.id === currentEleId ? { ...item, label: newItem } : item
      );
      setItems(newListItems);
      setCurrentEleId(null);
      setNewItem("");
      setIsEditing(false);
    } else {
      setItems([
        ...items,
        { id: Date.now(), label: newItem, checked: false }, // unique ID
      ]);
      setNewItem("");
    }
  };

  // Edit existing
  let handleUpdate = (id) => {
    let listItem = items.find((item) => item.id === id);
    if (listItem) {
      setNewItem(listItem.label);
      setIsEditing(true);
      setCurrentEleId(id);
    }
  };

  // Delete one
  let handleDelete = (id) => {
    let newItems = items.filter((item) => item.id !== id);
    setItems(newItems);
  };

  return (
    <main>
      <div className="input-container">
        <input
          type="text"
          value={newItem}
          placeholder="Enter task..."
          onChange={(event) => setNewItem(event.target.value)}
        />
        <button className="btn add-btn" onClick={handleAddorSaveItem}>
          {isEditing ? "Save" : "Add"}
        </button>
      </div>

      <ul>
        {items.map((item) => (
          <li key={item.id} className="item">
            <input
              type="checkbox"
              checked={item.checked}
              onChange={() => handleChecked(item.id)}
            />
            <label className={item.checked ? "checked" : ""}>
              {item.label}
            </label>
            <div className="btn-group">
              <button
                className="btn edit-btn"
                onClick={() => handleUpdate(item.id)}
              >
                Edit
              </button>
              <button
                className="btn delete-btn"
                onClick={() => handleDelete(item.id)}
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </main>
  );
};

export default Content;

// rafce - react arrow function component export default

//     let headingStyle ={
//         backgroundColor:"blue",
//         color: "white",
//         boxShadow: "10px 10px 5px black"

//     }
//     let Button = styled.button`
//         background-color : orange;
//         color : white;
//         padding : 10px;
//         border-radius : 10px;
//         font-size : 20px;
//         box-shadow: 5px 5px 5px grey;

//         &:hover{
//             background-color : red;
//             cursor : pointer;
//             color : yellow;
//             box-shadow: 5px 5px 5px black;
//         }
//     `
//     let NewButton = styled(Button)
//     ` background-color : green;
//     `

// function printSomething(e) {
//     console.log(e.target.innerText);
    

//     console.log("clicked success");
// }

// function printSomething1(user){
//     console.log(user);
    
// }


// const Content = () => {

//     let [ items,setItems] = useState( [
//         {id:1,label :"Html and css",checked: true},
//         {id:2,label :"Javascript",checked: true},
//         {id:3,label :"React.js",checked: false},

//     ] )

//     let [ newItem,setNewItem ] = useState( "" );
//     let [isEditing,setIsEditing] = useState(false)
//     let [currentEleId,setCurrentEleId] = useState (null)


//     let handleChecked = (id) => {
//         let newListItems = items.map( (item)=>{ return item.id === id? { ...item, checked : !item.checked  } : item; } );
        
//           setItems(newListItems);
//     }
    
//     let handleAddorSaveItem = ( )=>{
//         if(isEditing){
//             let newListItems = items.map((item)=>{
//             return item.id === currentEleId ? {...item, label : newItem } : item
//              })
//              setItems(newListItems)
//              setCurrentEleId(null)
//              setNewItem("")
//              setIsEditing(false)
           
//         }
//         else{
//             setItems( [ ...items, { id : items.length+1, label : newItem, checked: false } ] )
//             setNewItem("")

//         }
//             }


//     let handleUpdate = (id)=>{
//         let listItem = items.find( item => item.id === id )
//         setNewItem(listItem.label)
//         setIsEditing(true)
//         setCurrentEleId(id )
//     }
//     //filter handles boolean value if true,false = true; and true,true = false; its the condition of filter 
//     let handleDelete = (id)=>{
//         let newItems = items.filter( item => item.id !== id ).map((item,index)=> { 
//          return {...item,id : index + 1 }   
//         } )
//         setItems(newItems)

//     }


//   return (
//     <main>
//             <div>
//                 <input type="text" 
//                 value={newItem} 
//                 placeholder='enter your name'
//                 onChange={ (event)=>{setNewItem(event.target.value);
//                  } }
//                 />
//                 <button onClick={ handleAddorSaveItem } > {isEditing ? "SAVE" : "ADD"} </button>
//             </div>

//         <ul>
//             {
//                 items.map( (item ) =>{
//                     return (
//                     <li key={item.id}  className="item" >
//                         <input type="checkbox" checked={item.checked} onChange={ ()=> handleChecked(item.id) } />
//                         <label > {item.label} </label>
//                         <button role='button' id='edit' onClick={ ()=> handleUpdate(item.id)} >Edit</button>
//                         <button role='button' id='delete'  onClick={ ()=> handleDelete(item.id)} > Delete </button>
//                     </li>
//                     )
//                 } )
//             }
//         </ul>

//     </main>
//   )
// }

// export default Content






 {/* <h1 style={{backgroundColor: "blue",color: "white"}} > Main Content  </h1> */}



{/* // //rafc  class based component
// import React from 'react'

// let user = {id :1, person : "MohanRam "}

// let {id, person} = user;

// export const Content = () => { */}
{/* //   return (
//     <div> Content </div>
//   )
// } */}










