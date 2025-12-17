import React from 'react'
function Card(props) {
  return (
    <>
    <div style={{border:"1px solid black"}}>
        <img src={props.img} alt="" style={{
            width:"20%",
            heiht:"400px",
            objectFit:"cover",
            borderRadius:"10px"
        }}/>
        <p>name:{props.movie}</p>
        <p>rating:{props.rating}</p>
    </div>
    </>
  )
}

export default Card