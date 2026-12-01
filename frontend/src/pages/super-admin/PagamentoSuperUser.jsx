import { Wallet, Clock, CircleCheck, TriangleAlert, Check } from "lucide-react";
import CardPadrao from "../../components/cards/CardPadrao.jsx";

const PagamentoSuperUser = () => {
  return (
    <div className="p-5 flex flex-col gap-5 ">
      <div id="header" className="flex justify-between">
        <div id="text">
          <h1 className="font-semibold text-2xl">Pagamentos</h1>
          <p className="font-mono text-muted">Gestão e acompanhamento dos pagamentos e licenças dos tenants.</p>
        </div>
        <button className="border-2 border-gray-200 p-2 rounded">Registrar Pagamento</button>
      </div>
      <div id="cards" className="flex gap-5">
        <CardPadrao
          tituloCard="Receita Total(Mês)"
          legenda="Valor total adquirido."
          numero="0"
          icon={<Wallet />}
        />
        <CardPadrao
          tituloCard="Pagamentos pendentes."
          legenda="Aguardam confirmação"
          numero="0"
          icon={<Clock />}
        />
        <CardPadrao
          tituloCard="Pagamentos confirmados."
          legenda="Neste mês"
          numero="0"
          icon={<CircleCheck />}
        />
        <CardPadrao
          tituloCard="Pagamentos em atraso."
          legenda="Licenças por regularizar"
          numero="0"
          icon={<TriangleAlert />}
        />
      </div>
      <div
        id="pagamentos-pesquisa"
        className="p-5 border-2 border-slate-200 flex gap-2 items-center w-full"
      >
        <input
          type="text"
          name="tenant"
          id="tenant"
          className="border-2 border-gray-200 p-2 rounded-sm w-xl"
          placeholder="Pesquisar farmácia..."
        />
        <button className="border border-slate-300 hover:bg-slate-200 text-muted font-mono p-2 rounded-sm">
          Este mês
        </button>
        <button className="border border-slate-300 hover:bg-slate-200 text-muted font-mono p-2 rounded-sm">
          Esta semana
        </button>
        <button className="border border-slate-300 hover:bg-slate-200 text-muted font-mono p-2 rounded-sm">
          Hoje
        </button>
      </div>
      <div id="tabela" className="border-2 border-gray-200 ">
        <div
          id="header-ficheiros"
          className="p-3 flex gap-2 items-baseline-last border-b-2 border-gray-200"
        >
          <Clock size={30} />
          <div id="frases-header">
            <h1 className=" w-3xl font-medium text-sm ">Pagamentos Recentes</h1>
            <p className=" text-xs">Últimos pagamentos registrados</p>
          </div>
        </div>
        <div>
          <table className="border-collapse text-left">
            <thead className="bg-slate-50 text-slate-500 uppercase text-xs">
              <tr className="border-b-2 border-gray-200">
                <th className="px-5 py-2 font-semibold">Farmácia</th>
                <th className="px-5 py-2 font-semibold">NIF</th>
                <th className="px-5 py-2 font-semibold">Plano</th>
                <th className="px-5 py-2 font-semibold">Valor</th>
                <th className="px-5 py-2 font-semibold ">Data Pagamento</th>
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

export default PagamentoSuperUser;
