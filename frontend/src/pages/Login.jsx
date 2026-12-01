import {
  Check,
  Cross,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { useState } from "react";
import { cadastrarUserService, loginService } from "../services/authService";

function Login() {
  const [modo, setModo] = useState("registro");
  const [nome, setNome] = useState("");
  const [erroNome, setErroNome] = useState("");
  const [username, setUsername] = useState("");
  const [erroUsername, setErroUsername] = useState("");
  const [senha, setSenha] = useState("");
  const [erroSenha, setErroSenha] = useState("");

  const [sucesso, setSucesso] = useState(false);
  const [mensagem, setMensagem] = useState("");

  const registrarUser = async (e) => {
    e.preventDefault();
    if (!nome.trim()) {
      setErroNome("Campo obrigatório!");
      return;
    } else if (!username.trim()) {
      setErroUsername("Campo obrigatório!");
      return;
    } else if (!senha.trim()) {
      setErroSenha("Campo obrigatório!");
      return;
    }

    try {
      const registrarUser = await cadastrarUserService(nome, username, senha);
      const { success, status, message, data } = registrarUser.data;

      console.log("o que veio??", registrarUser);

      if (success === true) {
        setSucesso(true);
        setTimeout(() => {
          setSucesso(false);
        }, 5000);

        setMensagem(message);
      }

      if (!success && status === 500) {
        setMensagem(
          "Não foi possível concluir o registo. Tente novamente mais tarde.",
        );
        console.log("erro no servidor.");
      }
    } catch (error) {
      if(error.response?.status !== 500){
        console.log("erro na parte do user",error.response?.data.message)
        setMensagem(error.response?.data.message)
      }else if(error.response?.status === 500){
        console.log("erro no servidor",error.response?.data.message)
        setMensagem("Não foi possível concluir o registo. Tente novamente mais tarde.")
      }
      setTimeout(() => {
        setSucesso(false)
        setMensagem("")
      }, 5000);
    }
  };

  const login = async (e) => {
    e.preventDefault();
    if(!username.trim()){
      setErroUsername("Campo obrigatório!")
    } else if(!senha.trim()){
      setErroSenha("Campo obrigatório!")
    }

    try {
      const logar = await loginService(username,senha)
      const success = logar.response.success

      if(success === true){
        setMensagem(mensagem)
      }
    } catch (error) {

      if(error.response?.status !== 500){
        console.log("erro na parte do user",error.response?.data.message)
        setMensagem(error.response?.data.message)
      }else if(error.response?.status === 500){
        console.log("erro no servidor",error.response?.data.message)
        setMensagem("Não foi possível concluir o registo. Tente novamente mais tarde.")
      }
      
      setTimeout(() => {
        setMensagem("")
        setSucesso(false)
      }, 5000);
    }
  };
  return (
    <div id="login-cadastro" className="flex ">
      <div
        id="parte-esquerda"
        className="bg-primary overflow-hidden h-screen w-2xl p-10 text-white flex flex-col relative gap-45"
      >
        <div id="logo" className=" flex gap-2 items-baseline-last">
          <Cross size={35} className="bg-slate-800 p-2 " />
          <div id="nomes" className="flex flex-col ">
            <h1 className="font-bold">FARMAFLUX</h1>
            <p className="font-mono font-thin text-xs text-muted">
              GESTÃO DE FARMÁCIAS
            </p>
          </div>
        </div>
        <div id="content" className="flex flex-col gap-3 w-lg ">
          <p className="font-mono font-thin text-xs text-muted">
            A FARMÁCIA, NUM SÓ LUGAR
          </p>
          <h1 className="font-semibold text-5xl">
            Mais clareza em cada turno.
          </h1>
          <p className="font-mono font-thin text-sm text-muted">
            Organize vendas, inventário e equipa com uma visão simples da
            operação.
          </p>
          <div id="frases" className="flex flex-col gap-2">
            <div className="text-gray-300 flex gap-5">
              <p className="border-2 border-slate-800 h-5 ">
                <Check size={15} />
              </p>{" "}
              Dispensa e vendas num só terminal
            </div>
            <div className="text-gray-300 flex gap-5">
              <p className="border-2 border-slate-800 h-5 ">
                <Check size={15} />
              </p>{" "}
              Lotes e validades sob controlo
            </div>
            <div className="text-gray-300 flex gap-5">
              <p className="border-2 border-slate-800 h-5 ">
                <Check size={15} />
              </p>{" "}
              Relatórios para acompanhar a operação
            </div>
          </div>
        </div>
        <div
          id="decoracao"
          className="border-t border-l border-slate-800 h-45 w-68 pt-10 pl-10 absolute bottom-0 left-95 pointer-events-none"
        >
          <div className="border-t border-l border-slate-800 h-full w-full"></div>
        </div>

        <div
          id="rodape"
          className="font-mono font-thin text-xs uppercase text-muted w-xl py-3 border-t border-slate-800 flex justify-between absolute bottom-0"
        >
          <p>FarmaFlux . Angola </p>
          <p>Acesso seguro</p>
        </div>
      </div>
      <div
        id="parte-direita"
        className="w-4xl flex justify-center items-center h-screen"
      >
        <div id="content" className="w-1/2">
          <div id="header" className="">
            <p className="font-mono font-thin text-sm uppercase text-muted">
              Área de Acesso
            </p>
            {modo === "registro" ? (
              <div className="w-full ">
                <div className="flex flex-col gap-2">
                  <h1 className="font-medium text-2xl">Crie a sua Conta</h1>
                  <p className="text-slate-500 font-medium text-sm ">
                    Registe se para melhor organização da farmácia.
                  </p>
                </div>

                <div id="seccoes" className="py-5 w-full flex justify-center">
                  <span className="border-b-2 border-slate-300 pb-3 w-60 text-center text-muted">
                    Entrar
                  </span>
                  <span className="border-b-2 border-slate-900 pb-3 w-60 text-center font-medium">
                    Criar Conta
                  </span>
                </div>
                {/*formuláario de cadastro*/}
                <div id="form" className="flex flex-col gap-5">
                  <form
                    action=""
                    className="flex flex-col gap-2"
                    onSubmit={registrarUser}
                  >
                    <div className="flex flex-col">
                      <label htmlFor="nome">Nome:</label>
                      <input
                        name="nome"
                        id="nome"
                        type="text"
                        placeholder="insira o nome completo..."
                        className="border-2 border-slate-300 p-2 "
                        value={nome}
                        onChange={(e) => {
                          setNome(e.target.value);
                          setErroNome("");
                        }}
                      />
                      {erroNome && (
                        <p className="text-sm text-red-500">{erroNome}</p>
                      )}
                    </div>
                    <div className="flex flex-col">
                      <label htmlFor="username">Username:</label>
                      <input
                        type="text"
                        name="username"
                        id="username"
                        placeholder="ex: sunshine"
                        className="border-2 border-slate-300 p-2"
                        value={username}
                        onChange={(e) => {
                          setUsername(e.target.value);
                          setErroUsername("");
                        }}
                      />
                      {erroUsername && (
                        <p className="text-sm text-red-500">{erroUsername}</p>
                      )}
                    </div>
                    <div className="flex flex-col">
                      <label htmlFor="senha">Palavra-Passe:</label>
                      <input
                        type="password"
                        name="senha"
                        id="senha"
                        placeholder="*******"
                        className="border-2 border-slate-300 p-2"
                        value={senha}
                        onChange={(e) => {
                          setSenha(e.target.value);
                          setErroSenha("");
                        }}
                      />
                      {erroSenha && (
                        <p className="text-sm text-red-500">{erroSenha}</p>
                      )}
                    </div>
                    <div className="flex flex-col gap-2 ">
                      <button
                        className="flex gap-3 text-white bg-slate-900 p-2 w-full justify-center"
                        type="submit"
                      >
                        Criar Conta <ArrowRight />{" "}
                      </button>
                      {sucesso && (
                        <div className="flex gap-2 p-2 text-green-500 border-2 border-green-500  rounded-sm">
                          <CheckCircle2 size={30} />
                          <p>{mensagem}</p>
                        </div>
                      )}
                      {mensagem && !sucesso && (
                        <div className="flex gap-2 p-2 text-red-500 border-2 border-red-500  rounded-sm">
                          <AlertCircle size={30} />
                          <p>{mensagem}</p>
                        </div>
                      )}
                      <p className="text-muted text-sm flex justify-center">
                        Ja tem uma conta?{" "}
                        <button
                          className="hover:border-b-2 hover:border-slate-900  text-slate-900"
                          onClick={() => setModo("login")}
                          type="button"
                        >
                          {" "}
                          Entrar
                        </button>{" "}
                      </p>
                    </div>
                  </form>
                </div>
              </div>
            ) : (
              <div className="w-full ">
                <div className="flex flex-col gap-2">
                  <h1 className="font-medium text-2xl">
                    Bem-Vindo(a) de volta
                  </h1>
                  <p className="text-slate-500 font-medium text-sm ">
                    Entre com os dados da sua conta FarmaFlux.
                  </p>
                </div>

                <div id="seccoes" className="py-5 w-full flex justify-center">
                  <span className="border-b-2 border-slate-900 pb-3 w-60 text-center font-medium">
                    Entrar
                  </span>
                  <span className="border-b-2 border-slate-300 pb-3 w-60 text-center text-muted">
                    Criar Conta
                  </span>
                </div>
                {/*formuláario de login*/}
                <div id="form" className="flex flex-col gap-5">
                  <form
                    action=""
                    className="flex flex-col gap-2"
                    onSubmit={login}
                  >
                    <div className="flex flex-col">
                      <label htmlFor="username">Username:</label>
                      <input
                        type="text"
                        name="username"
                        id="username"
                        placeholder="ex: sunshine"
                        className="border-2 border-slate-300 p-2"
                        value={username}
                        onChange={(e) => {
                          setUsername(e.target.value);
                          setErroNome("");
                        }}
                      />
                      {erroUsername && (
                        <p className="text-sm text-red-500">{erroUsername}</p>
                      )}
                    </div>
                    <div className="flex flex-col">
                      <label htmlFor="senha">Palavra-Passe:</label>
                      <input
                        type="password"
                        name="senha"
                        id="senha"
                        placeholder="*******"
                        className="border-2 border-slate-300 p-2"
                        value={senha}
                        onChange={(e) => {
                          setSenha(e.target.value);
                          setErroSenha("");
                        }}
                      />
                      {erroSenha && (
                        <p className="text-sm text-red-500">{erroSenha}</p>
                      )}
                    </div>
                    <div className="flex flex-col gap-2 ">
                      <button
                        className="flex gap-3 text-white bg-slate-900 p-2 w-full justify-center"
                        type="submit"
                      >
                        Entrar <ArrowRight />{" "}
                      </button>
                      {sucesso && (
                        <div className="flex gap-2 p-2 text-green-500 border-2 border-green-500  rounded-sm">
                          <CheckCircle2 size={30} />
                          <p>{mensagem}</p>
                        </div>
                      )}
                      {mensagem && !sucesso && (
                        <div className="flex gap-2 p-2 text-red-500 border-2 border-red-500  rounded-sm">
                          <AlertCircle size={30} />
                          <p>{mensagem}</p>
                        </div>
                      )}
                      <p className="text-muted text-sm flex justify-center">
                        Ainda não tem uma conta?{" "}
                        <button
                          className="hover:border-b-2 hover:border-slate-900  text-slate-900"
                          onClick={() => setModo("registro")}
                          type="button"
                        >
                          {" "}
                          Criar conta
                        </button>{" "}
                      </p>
                    </div>
                  </form>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
