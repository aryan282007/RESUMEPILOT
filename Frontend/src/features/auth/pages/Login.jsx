import React, { useState } from "react";
import '../pages/auth.form.scss'
import { Link } from "react-router"
import {useAuth} from '../hooks/useAuth.js'
import { useNavigate } from "react-router"

function Login() {
 const {loading, handleLogin} = useAuth();
  const [email, setemail] = useState("");
  const [password , setpassword] =useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await handleLogin({ email, password });
      navigate('/'); // Redirect to home page after successful login
    } catch (err) {
      console.error('Login failed', err);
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
        <h1>Login</h1>
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label htmlFor="email">Email :</label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Enter your email"
              onChange={(e)=>{setemail(e.target.value)}}
            />
          </div>
          <div className="input-group">
            <label htmlFor="password">Password :</label>
            <input
              type="password"
              id="password"
              name="password"
              placeholder="Enter your password"
              onChange={(e)=>{setpassword(e.target.value)}}
            />
          </div>
          <button type="submit" className="button primary-button">Login</button>
        </form>
        <p>Don't have an account? <Link to="/register">Register</Link></p>
      </div>
    </main>
  );
}

export default Login;
