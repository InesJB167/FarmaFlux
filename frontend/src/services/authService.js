import api from "./api"

export const cadastrarUserService = async (nome,username,senha)=>{
    try {
        const dadosUser = {nome,username,senha}
        return await api.post("users/",dadosUser)
    } catch (error) {
        console.log(error)
        throw error
    }
}

export const loginService = async(username,senha)=>{
    try {
        const credenciais = {username,senha}
        return await api.post("auth/",credenciais)
    } catch (error) {
        console.log(error)
        throw error
    }
}