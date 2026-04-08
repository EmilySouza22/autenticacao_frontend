import Login from './components/Login';
import Register from './components/Register';
import './index.css';

function App() {
	const dataUser = false;

	return <>{dataUser ? <Login /> : <Register />}</>;
}

export default App;
