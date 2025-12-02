import logo from './logo.svg';
import './App.css';
import Add from './CSdept.jsx';
import Sub from './Mathsdept.jsx';
import React from 'react';

function App(){
  const[firstname,setName]=React.useState('')
  const[lastname,setlastName]=React.useState('')
  const[email,setEmail]=React.useState('')
  const[mobile,setMobile]=React.useState('')
  const[mark,setMark]=React.useState('')

  const handleChange=(event)=>{
    event.preventDefault();
    alert(`Hello, ${firstname} 
      SUCESSFULLY SUBMITTED YOUR DETAILS`);
  }
  return(
    <div>
      <div class='heading-app'>
<h1 >Student Form</h1>
      <h6>fill the student details</h6>
      </div>
      
      <form class='form-app'>
        FIRSTNAME:<input class='user-input' type='text' placeholder='Enter your firstname' value={firstname} onChange={(e)=>setName(e.target.value)     } required/>
       <br></br>
       LASTNAME:<input class='user-input' type='text' placeholder='Enter your lastname' value={lastname} onChange={(e)=>setlastName(e.target.value)     } />
       <br></br>
      EMAIL - ID:<input class='user-input' type='email' placeholder='Enter your email' value={email} onChange={(e)=>setEmail(e.target.value)}/>
       <br></br>
       MOBILE-NO:<input class='user-input' type='tel' placeholder='Enter your mobile number' value={mobile} onChange={(e)=>setMobile(e.target.value)}/>
       <br></br>
       YOUR-MARK:<input class='user-input' type='number' placeholder='Enter your mark' value={mark} onChange={(e)=>setMark(e.target.value)}/>
       <br></br><button class='user-input-submit' onClick={handleChange}>sumbit</button>
      <button class='user-input-reset'>reset</button>
      <br></br>
      </form>
    </div>
  )
}
  


export default App;

