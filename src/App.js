import logo from './logo.svg';
import './App.css';
import { useState } from 'react';

function App() {
  let [uname,setuname]=useState('')
  let [upass,setpass]=useState('')
  let handlesubmit=(event)=>{
    event.preventDefault();
    console.log(uname,upass)
  }
  let getuname=(event)=>{
    setuname(event.target.value)
  }
  return (
    <div className="App">

      <div className='container'>
        <div className='row'>
          <div className='col-lg-6'>
            <form onSubmit={handlesubmit}>
              <div className='text-start my-3'>
              <label>User Name</label>
              <input type='text' onChange={(event)=>setuname(event.target.value)} className='form-control' value={uname}/>
              </div>
              <div className='text-start my-3'>
              <label>PASSWORD</label>
              <input type='text' onChange={(event)=>setpass(event.target.value)} className='form-control' value={upass}/>
              </div>
              <div className='text-start'>
                <button>Login</button>
              </div>

            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
