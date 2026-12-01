import { Plus, Clock } from "lucide-react";
import { useState } from "react";
import ModalCriarTenant from "../../components/modals/ModalCriarTenant";

function Tenants() {
  const [aberto, setAberto] = useState(false)

  return (
    <div id="page" className="p-5 flex flex-col gap-5">
      <div id="header" className="flex justify-between">
        <div id="text">
          <h1 className="font-medium text-xl">Registro de Farmácias</h1>
          <p className="font-mono text-sm text-muted">Gestão das farmácias registadas na plataforma.</p>
        </div>
        <div id="button">
          <button className="border border-slate-300 hover:bg-slate-200 text-muted font-mono p-2 rounded-sm flex gap-2" onClick={()=> setAberto(true)}>
            Novo Tenant <Plus/>
          </button>
        </div>
      </div>
      <div
        id="tenant-pesquisa"
        className="p-5 border-2 border-slate-200 flex gap-2 items-center w-full"
      >
        <input
          type="text"
          name="tenant"
          id="tenant"
          className="border-2 border-gray-200 p-2 rounded-sm w-xl"
          placeholder="Pesquisar tenant..."
        />
        <button className="border border-slate-300 hover:bg-slate-200 text-muted font-mono p-2 rounded-sm">
          Todos
        </button>
        <button className="border border-slate-300 hover:bg-slate-200 text-muted font-mono p-2 rounded-sm">
          Ativo
        </button>
        <button className="border border-slate-300 hover:bg-slate-200 text-muted font-mono p-2 rounded-sm">
          Pendente
        </button>
        <button className="border border-slate-300 hover:bg-slate-200 text-muted font-mono p-2 rounded-sm">
          Suspenso
        </button>
        <button className="border border-slate-300 hover:bg-slate-200 text-muted font-mono p-2 rounded-sm">
          Cancelado
        </button>
      </div>
      <div id="tabela" className="border-2 border-gray-200 ">
            <div
              id="header-ficheiros"
              className="p-3 flex gap-2 items-baseline-last border-b-2 border-gray-200"
            >
              <Clock size={30} />
              <div id="frases-header">
                <h1 className=" w-3xl font-medium text-sm ">
                  Tenants Recentes
                </h1>
                <p className=" text-xs">Últimos farmácias registrados</p>
              </div>
            </div>
            <table className="border-collapse text-left">
              <thead className="bg-slate-50 text-slate-500 uppercase text-xs">
                <tr className="border-b-2 border-gray-200">
                  <th className="px-5 py-2 font-semibold">Farmácia</th>
                  <th className="px-5 py-2 font-semibold">NIF</th>
                  <th className="px-5 py-2 font-semibold">Data Registro</th>
                  <th className="px-5 py-2 font-semibold">Plano Licença</th>
                  <th className="px-5 py-2 font-semibold ">Próximo pagamento</th>
                  <th className="px-5 py-2 font-semibold">Estado</th>
                  <th className="px-5 py-2 font-semibold">Ações</th>
                  {/*Nas ações vou por visualizar, editar e suspender.*/}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                
              </tbody>
            </table>
      </div>
      {aberto && <ModalCriarTenant fechar={()=> setAberto(false)}/>}
    </div>
  );
}

export default Tenants;
