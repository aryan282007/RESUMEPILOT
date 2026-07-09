import React, { useState } from 'react'
import {useNavigate , Link} from 'react-router'
import {useAuth} from '../hooks/useAuth.js'


function Register() {
  const navigate = useNavigate();
  const {loading, handleRegister } = useAuth();
  const[username, setUsername]=useState("")
  const[password, setPassword]=useState("")
  const[email, setEmail]=useState("")

  const Formhandle = async (e)=>{
  e.preventDefault();

   try {
      await handleRegister({ username, email, password });
      navigate('/'); // Redirect to home page after successful registration
    } catch (err) {
      console.error('Registration failed', err);
    }
  }

  if (loading) {
    return (
      <main>
        <h1>Loading...........</h1>
      </main>
    );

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
              onChange={(e)=>{setemail(e.target.value)}}
            />
          </div>
           <div className="input-group">
            <label htmlFor="Username ">Username :</label>
            <input
              type="text"
              id="Username"
              name="Username"
              placeholder="Entre The Username"
              onChange={(e)=>{setUsername(e.target.value)}}
            />
          </div>
          <div className="input-group">
            <label htmlFor="Password ">Password :</label>
            <input
              type="passwoed"
              id="Password"
              name="Password"
              placeholder="Entre The password"
              onChange={(e)=>{setPassword(e.target.value)}}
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