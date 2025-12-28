import React, { useState } from "react";
import { useNavigate } from "react-router";
import Layout from "../components/Layout";

const AddFoodRecipe = () => {
  const [recipeData, setrecipeData] = useState({});
  const navigate = useNavigate();

  const onHandleChange = (e) => {
    let val = (e.target.name === 'ingredients') ? e.target.value.split(",") : e.target.value;
    setrecipeData(pre=>({...pre,[e.target.name]:val}))
  }

  const onHandleSubmit = async(e) => {
    e.preventDefault();
    // console.log(recipeData);
    let response = await fetch(`http://localhost:3000/recipe`,{
        method:'POST',
        headers: {
            'Content-Type': 'application/json',
            'authorization': 'bearer '+localStorage.getItem("token")
        },
        body: JSON.stringify(recipeData)
    })
    response = await response.json();
    console.log(response)
    if(response){
      navigate("/");
    }
  }
  return (
    <Layout>
      <div className="container">
        <form className="form" onSubmit={onHandleSubmit}>
          <div className="form-control">
            <label>Title</label>
            <input
              type="text"
              className="input"
              name="title"
              onChange={onHandleChange}
            ></input>
          </div>
          <div className="form-control">
            <label>Time</label>
            <input
              type="text"
              className="input"
              name="time"
              onChange={onHandleChange}
            ></input>
          </div>
          <div className="form-control">
            <label>Ingredients</label>
            <textarea
              type="text"
              className="input-textarea"
              name="ingredients"
              rows="5"
              onChange={onHandleChange}
            ></textarea>
          </div>
          <div className="form-control">
            <label>Instructions</label>
            <textarea
              type="text"
              className="input-textarea"
              name="instructions"
              rows="5"
              onChange={onHandleChange}
            ></textarea>
          </div>
          <div className="form-control">
            <label>Recipe Image</label>
            <input
              type="file"
              className="input"
              name="file"
              onChange={onHandleChange}
            ></input>
          </div>
          <button type="submit">Add Recipe</button>
        </form>
      </div>
    </Layout>
  );
};

export default AddFoodRecipe;
