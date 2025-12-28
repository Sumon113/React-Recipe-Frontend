import React, { useState } from 'react'
import foodRecipe from '../assets/resto-logo.jpg';
import Layout from '../components/Layout';
import RecipeItems from '../components/RecipeItems';
import { useNavigate } from 'react-router';
const Home = () => {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const addRecipe = () => {
    console.log("Clicked");
    let token = localStorage.getItem("token");
    if(token){
      navigate("/addRecipe");
    } else {
      setIsOpen(true);
    }
  }
  
  return (
    <>
      <Layout>
        <section className='home'>
            <div className='left'>
                <h1>Food Recipe</h1>
                <h5>It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using 'Content here, content here', making it look like readable English. Many desktop publishing packages and web page editors now use Lorem Ipsum as their default model text, and a search for 'lorem ipsum' will uncover many web sites still in their infancy.</h5>
                <button onClick={addRecipe}>Share your recipes</button>
            </div>
            <div className='right'>
                <img src={foodRecipe} width={250} height={230} />               
            </div>
        </section>
        {/* <div className='bg'>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320"><path fill="#d4f6e8" fillOpacity="1" d="M0,224L26.7,234.7C53.3,245,107,267,160,266.7C213.3,267,267,245,320,234.7C373.3,224,427,224,480,208C533.3,192,587,160,640,165.3C693.3,171,747,213,800,218.7C853.3,224,907,192,960,154.7C1013.3,117,1067,75,1120,74.7C1173.3,75,1227,117,1280,149.3C1333.3,181,1387,203,1413,213.3L1440,224L1440,320L1413.3,320C1386.7,320,1333,320,1280,320C1226.7,320,1173,320,1120,320C1066.7,320,1013,320,960,320C906.7,320,853,320,800,320C746.7,320,693,320,640,320C586.7,320,533,320,480,320C426.7,320,373,320,320,320C266.7,320,213,320,160,320C106.7,320,53,320,27,320L0,320Z"></path></svg>
        </div> */}
        <RecipeItems/>
      </Layout>
    </>
  )
}

export default Home
