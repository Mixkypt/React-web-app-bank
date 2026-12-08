import './login.css';
import { Card } from 'primereact/card';

function Login() {
  return (
    <div className="grid container" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
      <div style={{ width: '375pt' }}>
        <Card style={{ width: '100%' }}>
          <h1 style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>Login</h1>
          <form>
            <div className="p-field" style={{ marginBottom: '1rem'}}>
              <label htmlFor="username">Username : </label>
              <input type="text" id="username" name="username" className="p-inputtext p-component" style={{width: "80%"}} />
            </div>
            <div className="p-field" style={{ marginBottom: '1rem' }}>
              <label htmlFor="password">Password : </label>
              <input type="password" id="password" name="password" className="p-inputtext p-component" style={{width: "80%"}}/>
            </div>
            <div className='flex justify-content-center flex-wrap' >
              <button type="submit" className="p-button p-component">Login</button>
            </div>
            <div>
              <a href='./register' className='flex justify-content-center flex-wrap mt-3' style={{textDecoration: "none" , color: "#aaaaaa"}}>Not Have account?</a>
            </div>
            <div>
            <a href='./' className='flex justify-content-center flex-wrap mt-3' style={{textDecoration: "none" , color: "#aaaaaa"}}>Go back home</a>
            </div>
          </form>
        </Card>
      </div>
    </div>
  );
}

export default Login;
