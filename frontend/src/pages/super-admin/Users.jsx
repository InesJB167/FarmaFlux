import { Clock, UsersRound, UserRoundX, UserRoundCheck, UserRoundExclamationPoint } from "lucide-react";
import CardPadrao from "../../components/cards/CardPadrao.jsx";

function Users () {
  return (
    <div className="p-5 flex flex-col gap-5 ">
      <div id="header" className="flex justify-between">
        <div id="text">
          <h1 className="font-semibold text-2xl">Registo de usuários</h1>
          <p className="font-mono text-muted">Gestão e acompanhamento dos utilizadores do sistema.</p>
        </div>
        <button className="border-2 border-gray-200 p-2 rounded">Registrar utilizador</button>
      </div>
      <div id="cards" className="flex gap-5">
        <CardPadrao
          tituloCard="Total utlizadores"
          numero="0"
          icon={<UsersRound />}
        />
        <CardPadrao
          tituloCard="Utilizadores inativos."
          numero="0"
          icon={<UserRoundX />}
        />
        <CardPadrao
          tituloCard="Utilizadores ativos."
          numero="0"
          icon={<UserRoundCheck />}
        />
        <CardPadrao
          tituloCard="Utilizadores suspensos."
          numero="0"
          icon={<UserRoundExclamationPoint />}
        />
      </div>
      <div
        id="users-pesquisa"
        className="p-5 border-2 border-slate-200 flex gap-2 items-center w-full"
      >
        <input
          type="text"
          name="tenant"
          id="tenant"
          className="border-2 border-gray-200 p-2 rounded-sm w-xl"
          placeholder="Pesquisar por farmácia..."
        />
        <button className="border border-slate-300 hover:bg-slate-200 text-muted font-mono p-2 rounded-sm">
          Todos
        </button>
        <button className="border border-slate-300 hover:bg-slate-200 text-muted font-mono p-2 rounded-sm">
          Super users
        </button>
      </div>
      <div id="tabela" className="border-2 border-gray-200 ">
        <div
          id="header-users"
          className="p-3 flex gap-2 items-baseline-last border-b-2 border-gray-200"
        >
          <Clock size={30} />
          <div id="frases-header">
            <h1 className=" w-3xl font-medium text-sm ">Utilizadores Recentes</h1>
            <p className=" text-xs">Últimos utilizadores registrados</p>
          </div>
        </div>
        <div>
          <table className="border-collapse text-left">
            <thead className="bg-slate-50 text-slate-500 uppercase text-xs">
              <tr className="border-b-2 border-gray-200">
                <th className="px-5 py-2 font-semibold">Nome completo</th>
                <th className="px-5 py-2 font-semibold">Farmácia</th>
                <th className="px-5 py-2 font-semibold">Role</th>
                <th className="px-5 py-2 font-semibold ">Data Registro</th>
                <th className="px-5 py-2 font-semibold">Estado</th>
                <th className="px-5 py-2 font-semibold">Ações</th>
                {/**permitir visualizar ou eliminar */}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100"></tbody>
          </table>
        </div>
      </div>
    </div>
  );
};


export default Users;
