import React from 'react'
import Navbar from './components/Navbar'
import Cards from './components/Cards'

const App = () => {
  let data = [
    {
      imageUrl: "https://images.shiksha.com/mediadata/images/articles/1655635763phpVQHm5C.jpeg",
      heading: "Card 1 Heading",
      description: "Card 1 Description"
    },
    {
      imageUrl: "https://i.insider.com/5bd2234bdde867488579161f?width=700",
      heading: "Card 2 Heading",
      description: "Card 2 Description"
    },
    {
      imageUrl: "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_300,h_300,c_fit/FOOD_CATALOG/IMAGES/CMS/2024/11/29/dc90cc06-f883-430d-be4b-75141c8064d9_6b832721-694c-4df4-96f0-308388144da0.jpg",
      heading: "Card 3 Heading",
      description: "Card 3 Description"
    }];
    
  return (
    <div>
      <Navbar/>
      <Cards props="{"/>
    </div>

  )
}
export default App