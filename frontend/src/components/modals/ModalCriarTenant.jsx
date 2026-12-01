import {X} from "lucide-react"

function ModalCriarTenant ({fechar}){
  
  return(
    <div id="fundo-modal" className="flex justify-center items-center bg-black/50 fixed inset-0 z-50" onClick={fechar}>
        <div id="modal" className="flex flex-col gap-5 p-5 h-3/4 overflow-y-auto [&:: webkit-scrollbar]:hidden scrollbar-none rounded-2xl bg-white">
        <div id="header" className="flex justify-between">
          <div>
            <h1 className="font-bold text-2xl">
              Registar novo Tenant
            </h1>
            <p className="font-mono text-muted text-sm">
              Preencha os dados para registar uma nova farmácia na plataforma.
            </p>
          </div>
          <button onClick={fechar}><X size={30}/></button>
        </div>
        <form action="" className="flex flex-col gap-5">
            <div id="dados-farmacia" className="flex flex-col gap-2">
            <h2 className="font-semibold">
              01. Dados da farmácia
            </h2>
            <div className="flex flex-col ">
              <label htmlFor="nome" className="">Nome</label>
              <input type="text" name="nome" id="nome" placeholder="Ex.: Farmácia Central" className="border-2 border-gray-200 rounded-2xl p-2"/>
            </div>
            <div className="flex gap-2">
                <div className="flex flex-col w-full">
                  <label htmlFor="nif">NIF</label>
                  <input type="text" name="nif" id="nif" placeholder="Número de contribuinte" className="border-2 border-gray-200 rounded-2xl p-2"/>
                </div>
                <div className="flex flex-col w-full">
                  <label htmlFor="tel">Telefone</label>
                  <input type="text" name="tel" id="tel" placeholder="+244 9XX XXX XXX" className="border-2 border-gray-200 rounded-2xl p-2"/>
                </div>
            </div>
            <div className="flex flex-col">
              <label htmlFor="emailFarmacia">E-mail institucional</label>
              <input type="email" name="emailFarmacia" id="emailFarmacia" placeholder="farmaciacentrar@gmail.com" className="border-2 border-gray-200 rounded-2xl p-2"/>
            </div>
            <div className="flex flex-col">
              <label htmlFor="endereco">Endereço</label>
              <input type="text" name="endereco" id="endereco" placeholder="Província, município e endereço" className="border-2 border-gray-200 rounded-2xl p-2"/>
            </div>
          </div>
          <div id="licenciamento" className="flex flex-col gap-2">
            <h2>02. Licenciamento</h2>
            <div className="flex gap-2">
              <div className="flex flex-col w-full">
                <label htmlFor="planoLicenca">Plano de licença</label>
                <select name="planoLicenca" id="planoLicenca" className="border-2 border-gray-200 rounded-2xl p-2">
                  <option value="">Selecionar plano</option>
                  <option value="">Mensal</option>
                  <option value="">Trimestral</option>
                  <option value="">Semestral</option>
                  <option value="">Anual</option>
                </select>
              </div>
              <div className="flex flex-col w-45">
                <label htmlFor="numeroDispositivos">Limite de dispositivos</label>
                <input type="number" name="numeroDispositivos" id="numeroDispositivos" placeholder="0" className="border-2 border-gray-200 rounded-2xl p-2"/>
              </div>
            </div>
          </div>
          <div id="admin-farmacia" className="flex flex-col gap-2">
              <h2>03. Administrador da farmácia</h2>
              <div className="flex flex-col">
                <label htmlFor="nomeAdmin">Nome completo</label>
                <input type="text" name="nomeAdmin" id="nomeAdmin" placeholder="Nome do Administrador" className="border-2 border-gray-200 rounded-2xl p-2"/>
              </div>
              <div className="flex gap-2">
                  <div className="flex flex-col w-full">
                    <label htmlFor="username">Nome de utilizador</label>
                    <input type="text" name="username" id="username" placeholder="Ex.: admin.central" className="border-2 border-gray-200 rounded-2xl p-2"/>
                  </div>
                  <div className="flex flex-col w-full">
                    <label htmlFor="emailAdmin">E-mail</label>
                    <input type="email" name="emailAdmin" id="emailAdmin" placeholder="admin@gmail.com" className="border-2 border-gray-200 rounded-2xl p-2"/>
                  </div>
              </div>
              <div className="flex flex-col">
                <label htmlFor="senha">Palavra-passe inicial</label>
                <input type="password" name="senha" id="senha" placeholder="Definir palavra-passe" className="border-2 border-gray-200 rounded-2xl p-2"/>
              </div>
          </div>
          <div id="botoes" className="flex gap-2 justify-end">
              <button onClick={fechar} className="border-2 border-gray-200 rounded-2xl p-2">Cancelar</button>
              <button className="border-2 border-gray-200 rounded-2xl p-2">Registar Tenant</button>
          </div>
        </form>
    </div>
    </div>
    
  )
}

export default ModalCriarTenant