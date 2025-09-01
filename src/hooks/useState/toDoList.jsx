import React, { useState } from "react"
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTrash } from '@fortawesome/free-solid-svg-icons';


export default function ToDoList() {

  const [initail, setInitial] = useState();
  const [data, setData] = useState([]);

  const getInput = (e) => {
    setInitial(e.target.value);
  }

  const getData = () => {

    let store = [...data, initail]
    setData(store);
    setInitial("")
  }
  const deleteItem = (index) => {
    let filterItem = data.filter((currentItem, id) => {
      return id != index;
    })
    setData(filterItem)
  }



  return (
    <>
      <div className="container">
        <div>
          <input 
          style={{
            padding:"8px 8px",
            fontSize:"15px",
            borderRadius:"4px",
          }}
          type="text" placeholder="Enter your task" value={initail} onChange={getInput} ></input>
          <button
            style={{
              backgroundColor:"green",
              border:"2px solid black",
             marginLeft:"5px",
             padding:"7px 8px",
             fontSize:"12px",
             borderRadius:"4px",


            }}

           onClick={getData}>Upload</button>

        </div>

        {data.map((curVal, index) => {
          return (

            <>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: '100px' }}>
                <div><p >{curVal}</p></div>
                <div onClick={() => deleteItem(index)}><FontAwesomeIcon icon={faTrash} /></div>


              </div>


            </>

          )
        })}


      </div>

    </>
  )
}
