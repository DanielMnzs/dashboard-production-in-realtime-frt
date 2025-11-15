// src/components/Dashboard.js
import React, { useEffect, useState } from "react";
import { fetchDashboardSummary } from "../api/dashboardApi";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
} from "recharts";

const riskColorMap = {
  BAIXO: "#4caf50",
  MÉDIO: "#ff9800",
  ALTO: "#f44336",
};

export default function Dashboard() {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetchDashboardSummary()
      .then((res) => {
        const formatted = res.employees.map((emp) => ({
          name: emp.name,
          score: Number(emp.performanceScore),
          risk: emp.riskLevel,
        }));
        setData(formatted);
      })
      .catch((err) => {
        console.error(err);
      });
  }, []);

  return (
    <div style={{ padding: "2rem" }}>
      <h1>📊 Performance & Risco por Operador</h1>
      <p>
        Este dashboard mostra a previsão de performance e risco de queda de
        rendimento baseado nos últimos 7 dias de operação.
      </p>

      <BarChart
        width={900}
        height={400}
        data={data}
        style={{ marginTop: "2rem" }}
      >
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="name" />
        <YAxis domain={[0, 100]} />
        <Tooltip />
        <Legend />
        <Bar
          dataKey="score"
          name="Score de Performance"
          label={{ position: "top" }}
          // cor dinâmica baseada no risco
          fill="#8884d8"
        />
      </BarChart>

      <div style={{ marginTop: "1rem" }}>
        {data.map((emp) => (
          <div key={emp.name}>
            <strong>{emp.name}</strong> – Score: {emp.score} – Risco:{" "}
            <span style={{ color: riskColorMap[emp.risk] }}>{emp.risk}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
