// src/api/dashboardApi.js
import axios from "axios";

// A URL base da sua API Java (que está na porta 8080)
const API_BASE_URL = "http://localhost:8080/api";

export const fetchDashboardSummary = async () => {
  try {
    // Chama o endpoint /api/dashboard/summary
    const response = await axios.get(`${API_BASE_URL}/dashboard/summary`);
    return response.data;
  } catch (error) {
    console.error("Erro ao buscar dados do dashboard:", error);
    // Retorna um array vazio em caso de erro
    return { employees: [] };
  }
};
