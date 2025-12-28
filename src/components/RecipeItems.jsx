import React, { useEffect, useState } from "react";
import { IoIosTime } from "react-icons/io";
import { FaHeart } from "react-icons/fa";
import { FaEdit } from "react-icons/fa";
import foodRecipe from '../assets/hakka-noodles.webp';
import { MdDelete } from "react-icons/md";
import { Link } from "react-router";
const RecipeItems = () => {
  const [foodItems, setFoodItems] = useState([]);
  let path = window.location.pathname === "/myRecipe";
  useEffect(() => {
    foodData();
  }, []);
  const foodData = async () => {
    const dataUrl = "http://localhost:3000/recipe/";
    let response = await fetch(dataUrl);
    response = await response.json();
    console.log(response);
    setFoodItems(response.recipes);
  };
  const onDelete = async(id)=>{
    let response = await fetch(`http://localhost:3000/recipe/${id}`,{
        method:'DELETE'
    })
    response = await response.json();
    console.log(response)
    if(response.status == 'ok'){
      foodData()
    }
  }
  return (
    <>
    <div className="card-container">
        {
            foodItems?.map((item,index)=>(
                <div key={index} className="card">
                    <img src={foodRecipe} width={120} height={100} />
                    <div className="card-body">
                        <div className="title">{item.title}</div>
                        <div className="icons">
                            <div className="timer"><IoIosTime />30min</div>
                            {!path ? <FaHeart /> :
                            <div className="action">
                              <Link to={`/editRecipe/${item._id}`} className="editIcon"><FaEdit /></Link>
                              <MdDelete onClick={()=>onDelete(item._id)} className="deleteIcon" />
                            </div>}
                        </div>
                    </div>
                </div>
            ))
        }
    </div>
    <br/>
    <br/>
    </>
  );
};

export default RecipeItems;
