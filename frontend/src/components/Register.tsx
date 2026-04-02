import axios from "axios";

function Register() {
    const Registrar = async () => {
        try {
            const response = await axios.post("http://localhost:3000/register", {

            })
            if (response?.data) {

            }
        } catch (error) {
            console.log(error)
            alert("Erro ao realizar cadastro, dados inválidos")
        }
    }
    return (
        <>
        </>
    )
}


export default Register;