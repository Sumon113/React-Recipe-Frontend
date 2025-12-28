import React from 'react'
import Layout from '../components/Layout';
import foodRecipe from '../assets/resto-logo.jpg';
import RecipeItems from '../components/RecipeItems';

const MyRecipe = () => {
  return (
    <Layout>
      <section className='home'>
          <div className='left'>
              <h1>Food Recipe</h1>
              <h5>It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using 'Content here, content here', making it look like readable English. Many desktop publishing packages and web page editors now use Lorem Ipsum as their default model text, and a search for 'lorem ipsum' will uncover many web sites still in their infancy.</h5>
          </div>
          <div className='right'>
              <img src={foodRecipe} width={250} height={230} />               
          </div>
      </section>
      <RecipeItems/>
    </Layout>
  )
}

export default MyRecipe
