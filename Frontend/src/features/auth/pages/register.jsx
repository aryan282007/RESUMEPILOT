import React from 'react'
import {useNavigate , Link} from 'react-router'

function Register() {
  const navigate = useNavigate();

  const Formhandle =  (e)=>{
  e.preventDefault();
}

  return (
    <main>
      <div className="form-container">
        <h1>Register</h1>
        <form onSubmit={Formhandle}>
          <div className="input-group">
            <label htmlFor="email ">Email :</label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Entre The Email"
            />
          </div>
           <div className="input-group">
            <label htmlFor="Username ">Username :</label>
            <input
              type="text"
              id="Username"
              name="Username"
              placeholder="Entre The Username"
            />
          </div>
          <div className="input-group">
            <label htmlFor="Password ">Password :</label>
            <input
              type="passwoed"
              id="Password"
              name="Password"
              placeholder="Entre The password"
            />
          </div>
          <button className="button primary-button">Register</button>
        </form>
        <p>Already have an account? <Link to="/login">Login</Link></p>
      </div>
    </main>
  );
  
}

export default Register;