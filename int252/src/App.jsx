
import React from 'react'
import Navbar from './components/navbar';
import Cards from './components/Cards';

function App() {
  // let data1 = "Hello Students"
  // var data2 = ["Ram","Shyam","Krishna"]
  const data = [
    {
      url: "https://getyourcollege.s3.ap-south-1.amazonaws.com/college/images/1748253771746.jpeg",
      Title: "Lovely Professional University",
      Description: "Good lovely is the"
    },
    {
      url: "https://recipesblob.oetker.in/assets/d8a4b00c292a43adbb9f96798e028f01/1272x764/pizza-pollo-arrostojpg.webp",
      Title: "Dominos",
      Description: "Good is the pizza"
    },
    {
      url: "https://rapido-app-assets-staging.storage.googleapis.com/fc70552b297693e48cef580e9f9c50c3_1738574004491.webp",
      Title: "Rapido",
      Description: "Good is the rapido is the"
    }
  ]
  return (
    <div>
      <>
        <Navbar />
        <Cards props ={data} />
      </>
      <div>
        {/* <p>Hello Students</p>
        <p>{data1}</p>
        <p>{data2[1]}</p>
        <p>{data3}</p> */}
      </div>
    </div>
  )
}

export default App;