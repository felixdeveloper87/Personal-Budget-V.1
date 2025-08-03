// Atualizar a URL da API para apontar para o backend implantado
const API_BASE_URL = "http://localhost:8080";

export const getAuthHeaders = () => {
  const token = localStorage.getItem('token');
  return {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`
  };
};

export const TransactionService = {
  getAllTransactions: async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/transactions`, {
        headers: getAuthHeaders()
      });
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      return await response.json();
    } catch (error) {
      console.error('Erro ao buscar transações:', error);
      throw error;
    }
  },

  deleteTransaction: async (id) => {
    try {
      const response = await fetch(`${API_BASE_URL}/transactions/${id}`, {
        method: 'DELETE',
        headers: getAuthHeaders()
      });
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      return true;
    } catch (error) {
      console.error(`Erro ao excluir transação ${id}:`, error);
      throw error;
    }
  }
};

export const IncomeService = {
  createIncome: async (incomeData) => {
    const response = await fetch(`${API_BASE_URL}/api/incomes`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(incomeData)
    });

    console.log("📦 RAW response:", response);
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    return await response.json();
  },

  getAllIncomes: async () => {
    const response = await fetch(`${API_BASE_URL}/api/incomes`, {
      headers: getAuthHeaders()
    });
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    return await response.json();
  },

  getIncomesByAccountId: async (accountId) => {
    const response = await fetch(`${API_BASE_URL}/api/incomes/account/${accountId}`, {
      headers: getAuthHeaders()
    });
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    return await response.json();
  },
  deleteIncome: async (id) => {
    const response = await fetch(`${API_BASE_URL}/api/incomes/${id}`, {
      method: 'DELETE',
      headers: getAuthHeaders(),
    });
    if (!response.ok) throw new Error("Failed to delete income");
  },
  updateIncome: async (id, data) => {
    const response = await fetch(`${API_BASE_URL}/api/incomes/${id}`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error("Failed to update income");
    return await response.json();
  },
};


export const ExpenseService = {
  createExpense: async (expenseData) => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/expenses`, {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify(expenseData)
      });
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      return await response.json();
    } catch (error) {
      console.error('Erro ao criar despesa:', error);
      throw error;
    }
  },

  getAllExpenses: async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/expenses`, {
        headers: getAuthHeaders()
      });
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      return await response.json();
    } catch (error) {
      console.error('Erro ao buscar despesas:', error);
      throw error;
    }
  },
  getExpensesByAccountId: async (accountId) => {
    const response = await fetch(`${API_BASE_URL}/api/expenses/account/${accountId}`, {
      headers: getAuthHeaders()
    });
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    return await response.json();
  },
  deleteExpense: async (id) => {
    const response = await fetch(`${API_BASE_URL}/api/expenses/${id}`, {
      method: 'DELETE',
      headers: getAuthHeaders(),
    });
    if (!response.ok) throw new Error("Failed to delete expense");
  },
  updateExpense: async (id, data) => {
    const response = await fetch(`${API_BASE_URL}/api/expenses/${id}`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error("Failed to update expense");
    return await response.json();
  },

};

export const SummaryService = {
  getSummary: async (period) => {
    try {
      const response = await fetch(`${API_BASE_URL}/summary?period=${period}`, {
        headers: getAuthHeaders()
      });
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      return await response.json();
    } catch (error) {
      console.error(`Erro ao buscar resumo para período ${period}:`, error);
      throw error;
    }
  }
};

export const AccountService = {
  getAllAccounts: async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/accounts`, {
        headers: getAuthHeaders()
      });
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      return await response.json();
    } catch (error) {
      console.error('Erro ao buscar contas:', error);
      throw error;
    }
  },

  getAccountById: async (accountId) => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/accounts/${accountId}`, {
        headers: getAuthHeaders()
      });
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      return await response.json();
    } catch (error) {
      console.error('Erro ao buscar conta por ID:', error);
      throw error;
    }
  },

  createAccount: async ({ name, balance }) => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/accounts`, {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify({ name, balance })
      });
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      return await response.json();
    } catch (error) {
      console.error('Erro ao criar conta:', error);
      throw error;
    }
  },

  deleteAccount: async (accountId) => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/accounts/${accountId}`, {
        method: 'DELETE',
        headers: getAuthHeaders()
      });
      if (!response.ok) throw new Error(`Erro ao deletar: ${response.status}`);
    } catch (error) {
      console.error('Erro ao deletar conta:', error);
      throw error;
    }
  }
};
