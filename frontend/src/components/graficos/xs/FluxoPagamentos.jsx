import {
  ResponsiveContainer,
  BarChart,
  Bar,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip
} from "recharts";

function FluxoPagamentosTenants() {
  const dadosPagamentos = [
    { mes: "Jun", valor: 0 },
    { mes: "Jul", valor: 0 },
    { mes: "Ago", valor: 0 },
    { mes: "Set", valor: 0 },
    { mes: "Out", valor: 0 },
    { mes: "Nov", valor: 0 },
  ];
  return (
  <div className="w-full border-2 border-gray-200 rounded-2  mt-4" >
        <h1 className="border-b-2 border-gray-200 p-2">Evolução de Pagamentos Valores recebidos mensalmente (Kz)</h1>
        <div id="grafico" className="w-full h-auto p-5">
          <ResponsiveContainer width="100%" height={250} >
          <BarChart data={dadosPagamentos}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="mes" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="valor" fill="#16A34A" />
          </BarChart>
        </ResponsiveContainer>
        </div>
        
      </div>
);
}

export default FluxoPagamentosTenants;
