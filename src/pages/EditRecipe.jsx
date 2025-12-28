import React, { useEffect, useState } from 'react'
import Layout from '../components/Layout'
import { useNavigate, useParams } from 'react-router';

const EditRecipe = () => {
  const [recipeData, setrecipeData] = useState({});
  const navigate = useNavigate();
  const {id} = useParams();
  console.log(id);
  const getData = async()=>{
    const dataUrl = "http://localhost:3000/recipe/"+id;
    let response = await fetch(dataUrl);
    response = await response.json();
    console.log(response);
    setrecipeData({
        title:response.title,
        ingredients:response.ingredients,
        instructions:response.instructions,
        time:response.time
    })
  }
  useEffect(()=>{
    getData()
  },[])

  const onHandleChange = (e) => {
    let val = (e.target.name === 'ingredients') ? e.target.value.split(",") : e.target.value;
    setrecipeData(pre=>({...pre,[e.target.name]:val}))
  }

  const onHandleSubmit = async(e) => {
    e.preventDefault();
    // console.log(recipeData);
    let response = await fetch(`http://localhost:3000/recipe/${id}`,{
        method:'PUT',
        headers: {
            'Content-Type': 'application/json',
            'authorization': 'bearer '+localStorage.getItem("token")
        },
        body: JSON.stringify(recipeData)
    })
    response = await response.json();
    console.log(response)
    if(response){
      navigate("/myRecipe");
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
              value={recipeData.title}
              onChange={onHandleChange}
            ></input>
          </div>
          <div className="form-control">
            <label>Time</label>
            <input
              type="text"
              className="input"
              name="time"
              value={recipeData.time}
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
              value={recipeData.ingredients}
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
              value={recipeData.instructions}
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
  )
}

export default EditRecipe
