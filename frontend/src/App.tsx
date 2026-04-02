import Login from './components/Login';
import Register from './components/Register';
import './index.css';

function App() {
  const dataUser = "0";
  
  return (
    <>
      { dataUser !== null ? 
      (<Register/>) 
      : 
      (<Login/>)
      }
    </>
  )
}

export default App;