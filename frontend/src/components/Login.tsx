import { useState } from 'react';
import axios from 'axios';

function Login() {
	const [email, setEmail] = useState('');
	const [senha, setSenha] = useState('');
	const [dataLogin, setDataLogin] = useState(null);
	const logar = async () => {
		//validação para campos vazios
		if (!email || !senha) {
			alert('Preencha os campos');
			return;
		}

		try {
			const response = await axios.post('http://localhost:3000/login', {
				email,
				senha,
			});
			if (response?.data) {
				console.log('Objeto inteiro:', response.data);
				console.log('Tentando acessar:', response.data.dadosUsuario);
				setDataLogin(response.data);
			}
		} catch (error) {
			console.log(error);
			alert('Erro ao fazer o login, verifique suas credenciais!');
		}
	};
	return (
		<>
			{dataLogin !== null ? (
				<div className="flex flex-col bg-gray-400 w-full pt-32 items-center h-screen">
					<h1 className="text-2xl font-semibold text-white">
						Seja bem-vindo {dataLogin}
					</h1>
					<button
						className="bg-red-800 px-5 py-2 text-white rounded-2xl"
						onClick={() => setDataLogin(null)}
					>
						Sair
					</button>
				</div>
			) : (
				<div className="flex flex-col gap-5 bg-gray-400 w-full justify-center items-center h-screen">
					<form className="flex gap-2 w-full flex-col items-center justify-center">
						<label htmlFor="email">Email:</label>

						<input
							type="email"
							onChange={(e) => setEmail(e.target.value)}
							name="email"
							id=""
							className="bg-white rounded-2xl outline-none pl-4"
						/>

						<label htmlFor="password">Senha:</label>

						<input
							type="password"
							onChange={(e) => setSenha(e.target.value)}
							name="password"
							id=""
							className="bg-white rounded-2xl outline-none pl-4"
						/>
					</form>
					<button
						onClick={logar}
						className="bg-gray-800 px-5 py-2 text-white rounded-2xl cursor-pointer outline-none"
					>
						Login
					</button>
				</div>
			)}
		</>
	);
}

export default Login;
