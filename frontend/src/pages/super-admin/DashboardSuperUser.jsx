import CardPadrao from "../../components/cards/CardPadrao.jsx";
import FluxoPagamentosTenants from "../../components/graficos/xs/FluxoPagamentos.jsx";
import FluxoTenants from "../../components/graficos/xs/FluxoTenants.jsx";
import { Clock } from "lucide-react";

function DashboardSuperUser() {
  return (
    <div id="page" className="p-5 flex flex-col gap-5 h-full overflow-auto">
      <div id="header" className="">
        <h1>Visão Geral da Plataforma</h1>
      </div>
      <div id="cards" className="flex gap-5">
        <CardPadrao
          tituloCard="Total de Tenants"
          numero="0"
          legenda="Farmácias registadas"
        />
        <CardPadrao
          tituloCard="Tenants Ativos"
          numero="0"
          legenda="Farmácias com licença ativa"
        />
        <CardPadrao
          tituloCard="Licenças Pendentes"
          numero="0"
          legenda="Licenças por regularizar"
        />
        <CardPadrao
          tituloCard="Pagamentos do Mês"
          numero="0"
          legenda="Total recebido em Kz"
          detalhe="Kz"
        />
      </div>
      <div id="graficos" className="flex gap-2 w-full ">
        <FluxoTenants/>
        <FluxoPagamentosTenants/>
      </div>
      <div>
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
                  <th className="px-5 py-2 font-semibold">Estado</th>
                  <th className="px-5 py-2 font-semibold">Pagamento</th>
                  <th className="px-5 py-2 font-semibold ">Data Pagamento</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                
              </tbody>
            </table>
          </div>
      </div>
    </div>
  );
}

export default DashboardSuperUser;
