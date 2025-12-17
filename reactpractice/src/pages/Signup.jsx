import React from 'react'
import { useRef } from 'react'
function Signup() {
  //state variables
 // const [username,setusername]=useState('')
  //const [email,setemail]=useState('')
  //const [password,setpassword]=useState('')
  
  let usernameref=useRef(null)
  let passwordref=useRef(null)
  let emailref=useRef(null)

  //handle the submit
 async function handlesubmit(e){
   e.preventDefault()

  let data={username:usernameref.current.value,email:emailref.current.value,password:passwordref.current.value/*username,password,email*/}
   //sedn this data to backend
   
 let finalres= await fetch('http://localhost:5000/signup',{
    method:'POST',
    headers:{"Content-Type":"application/json"},
    body:JSON.stringify(data)
   })
   let ultimateresult=await finalres.json()
   alert(`${ultimateresult.msg}`)

  }

  return (
    <>
    <div style={{textAlign:"center"}} >
    <h2>Registration Form</h2>
     <form onSubmit={handlesubmit}  >
      <div>
      <label htmlFor="">Username</label>  <br />
   <input ref={(usernameref)} /*value={username}  onChange={(e)=>setusername(e.target.value)}  */ type="text" />
     /* </div>

      <div>
  <label htmlFor="">email</label>   <br />
   <input ref={(emailref)}/*value={email} onChange={(e)=>setemail(e.target.value)} */type="text" />
    /*  </div>

      <div>

   <label htmlFor="">Password</label> <br /> 
   <input  ref={(passwordref)}/*value={password}  onChange={(e)=>setpassword(e.target.value)}   */type="password" />
   /*   </div>  <br /> 
   
<button  style={{backgroundColor:"skyblue"}}   type='submit'>Register</button>

     </form>

    </div>


    
    
    </>
  )
}

export default Signup

