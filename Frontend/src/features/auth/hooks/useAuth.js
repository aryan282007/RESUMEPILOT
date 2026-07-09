import { useContext,useEffect} from "react";
import { AuthContext } from "../auth.context";
import {authAPI} from '../services/auth.api.js'

export const useAuth = ()=>{
  const context = useContext(AuthContext);
  const {user, setUser, loading, setLoading} = context;

  const handleLogin = async ({email, password})=>{
      setLoading(true);
      try {
      const data =await authAPI.login(email, password);
      setUser(data.user);
      } catch (error) {
        
      }finally{
      setLoading(false);
      }   
  }

  const handleRegister = async ({username, email, password})=>{
      setLoading(true);
      try {
      const data =await authAPI.register(username, email, password);
      setUser(data.user);
      } catch (error) {
        
      }finally{
      setLoading(false);
      } 
  }

  const handleLogout = async ()=>{
      setLoading(true);
     try {
      const data =await authAPI.logout();
      setUser(null);
     } catch (error) {
      
     }finally{
     setLoading(false);
     }  
  }

  return {user, loading, handleLogin, handleRegister, handleLogout};
}

useEffect(()=>{
    const fetchUser = async ()=>{
      const data = await authAPI.getme();
      setUser(data.user);
      setLoading(false);
    };
    fetchUser();
  }, []);