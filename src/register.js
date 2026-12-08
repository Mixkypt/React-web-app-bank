import './login.css';
import { useContext, useState } from 'react';
import { Card } from 'primereact/card';
import { Link } from 'react-router-dom';
import Login from './Login';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function Register() {
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    email: '',
    username: '',
    password_hash: '',
    confirmPassword: ''
  });
  
  const handleSubmit = async (e) => {
    if (formData.password !== formData.confirmPassword) {
      alert("Passwords don't match!");
      return;
    } else {
      try {
        const response = await axios.post('http://localhost:5000/register', formData);
        console.log('Form submitted:', response.data);
        navigate('/Login');
      } catch (error) {
        console.error('Error submitting form:', error);
        alert('There was an error submitting your form. Please try again later.');
      }
    }
  };  
  
  return (
    <div className="grid container" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
      <div style={{ width: '375pt' }}>
        <Card style={{ width: '100%' }}>
          <h1 style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>Register</h1>
          <form onSubmit={handleSubmit} >
            <div className="p-field" style={{ marginBottom: '1rem' }}>
              <label htmlFor="username">Username : </label>
              <input type="text" id="username" name="username" className="p-inputtext p-component" style={{ width: "80%" }} value={formData.username}
              onChange={(e) => setFormData({ ...formData, username: e.target.value })}/>
            </div>
            <div className="p-field" style={{ marginBottom: '1rem' }}>
              <label htmlFor="email">Email : </label>
              <input type="email" id="email" name="email" className="p-inputtext p-component" style={{ width: "88%" }} value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })} />
            </div>
            <div className="p-field" style={{ marginBottom: '1rem' }}>
              <label htmlFor="password">Password : </label>
              <input type="password" id="password" name="password" className="p-inputtext p-component" style={{ width: "80%" }} value={formData.password_hash}
              onChange={(e) => setFormData({ ...formData, password_hash: e.target.value })} />
            </div>
            <div className="p-field" style={{ marginBottom: '1rem' }}>
              <label htmlFor="confirmPassword">Confirm Password : </label>
              <input type="password" id="confirmPassword" name="confirmPassword" className="p-inputtext p-component" style={{ width: "66%" }} value={formData.confirmPassword}
              onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}/>
            </div>
            <div className='flex justify-content-center flex-warp mt-3'>
              <button type="submit" className="p-button p-component">Register</button>
            </div>
            <div>
              <a className='flex justify-content-center flex-warp mt-3' href='./Login' style={{ textDecoration: "none", color: "#aaaaaa" }}>Already have a account?</a>
            </div>
            <div>
              <a href='./' className='flex justify-content-center flex-wrap mt-3' style={{ textDecoration: "none", color: "#aaaaaa" }}>Go back home</a>
            </div>
          </form>
        </Card>
      </div>
    </div>
  );
}

export default Register;
