/*
/*import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'*/
//import Demo from './Demo'
//import Test from './Test'

/*
import './App.css'
import Header from './components/Header'
import Card from './components/Card'
function App() {
 
  return (
    
    <>
  <Header />
  <section>
    <Card img="https://i.pinimg.com/736x/01/c7/64/01c764512f0cfcdf2aaeae4e45489cb5.jpg" movie="Theri" rating="5"/>
    <Card img="https://rukminim2.flixcart.com/image/480/640/klqx30w0/poster/g/k/y/medium-baahubali-movie-wall-poster-for-room-with-gloss-original-imagyt8zgtfwzkpn.jpeg?q=90" movie="kgf" rating="5"/>
    <Card img="https://upload.wikimedia.org/wikipedia/en/f/f0/Bigil_poster.jpg"  movie="Bigil" rating="3.5"/>
    <Card img="https://m.media-amazon.com/images/M/MV5BNDM4MWY1MDItZmViNC00NDFhLWFmZDEtNGYzYmMwMDFjZTA5XkEyXkFqcGc@._V1_.jpg" movie="Hinaana" rating="5"/>
  
  </section>
    </>*/

    /*
  import './App.css'
  import {useState}from 'react'
  function App(){
    const[count,setcount]=useState(0)
    const[secondbtn,setsecondbtn]=useState(1)
    const[name,setname]=useState("aishwarya")
    function handlecount(){
      setcount(count=>count+1)
    }

    function diff(){
      setsecondbtn(secondbtn=>secondbtn-1)
    }

    function magic(){
      setname(name=>"hi "+name)
    }
    return (
      <>
      <button onClick={handlecount}>count {count}</button>
      <button onClick={diff}>count {secondbtn}</button>
      <button onClick={magic}>{name}</button>
      </>
    )
  }
 
export default App
*/
/*
import './App.css'
import { useState, useEffect } from 'react'
function App() {
  const [products, setproducts] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3000/products")
      .then(response => response.json())
      .then(data => setproducts(data.products));
  }, []);

  return (
    <>
      <h1>E-commerce</h1>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "60px" }}>
        {products.map((p) => (
          <div
            key={p.id}
            style={{
              border: "1px solid black",
              width: "250px",
              padding: "10px",
              borderRadius: "10px"
            }}
          >
            <img
              src={p.img}       // <-- FIXED
              alt={p.title}
              style={{
                width: "100%",
                height: "200px",
                objectFit: "contain"
              }}
            />

            <p style={{ fontWeight: "bold" }}>{p.title}</p>
            <p>Price: ${p.price || p.pricee}</p>
          </div>
        ))}
      </div>
</>
);
}
export default App 
 */


import React from 'react'
import './App.css'
import {BrowserRouter,Route,Routes} from 'react-router-dom'
import Header from './components/Header'
import About from './pages/About'
import Home from './pages/Home'
import Product from './pages/Product'
import Signin from './pages/Signin'
import Signup from './pages/Signup'
function App() {
  return (
    <>
    <BrowserRouter>
 <Header/>
 <Routes>
  <Route path='/' element={<Home/>}/>
  <Route path='/about' element={<About/>}/> 
   <Route path='/product' element={<Product/>}/>
    <Route path='/signin' element={<Signin/>}/>  
     <Route path='/signup' element={<Signup/>}/> 
 </Routes>
    </BrowserRouter>
   
    </>
  )
}

export default App