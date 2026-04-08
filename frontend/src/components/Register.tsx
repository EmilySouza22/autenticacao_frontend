import axios from 'axios';
import { useState } from 'react';

function Register() {
	const [cadastroEmail, setCadastroEmail] = useState('');
	const [cadastroSenha, setCadastroSenha] = useState('');
	const [dataRegister, setDataRegister] = useState(null);

	const Registrar = async () => {
		try {
			const response = await axios.post('http://localhost:3000/register', {
				email: cadastroEmail,
				senha: cadastroSenha,
			});
			if (response?.data) {
				setDataRegister(response.data);
			}
		} catch (error) {
			console.log(error);
			alert('Erro ao realizar cadastro, dados inválidos');
		}
	};
	return (
		<>
			<div className="flex flex-col gap-5 bg-gray-400 w-full justify-center items-center h-screen">
				<form className="flex gap-2 w-full flex-col items-center justify-center">
					<label htmlFor="email">Email:</label>
					<input
						type="email"
						id="email"
						value={cadastroEmail}
						onChange={(e) => setCadastroEmail(e.target.value)}
						placeholder="Digite seu email"
					/>

					<label htmlFor="senha">Senha:</label>
					<input
						type="password"
						id="senha"
						value={cadastroSenha}
						onChange={(e) => setCadastroSenha(e.target.value)}
						placeholder="Digite sua senha"
					/>

					<button
						type="button"
						onClick={Registrar}
						className="bg-blue-600 px-5 py-2 text-white rounded-2xl hover:bg-blue-700"
					>
						Registrar
					</button>
				</form>
			</div>
		</>
	);
}

export default Register;
