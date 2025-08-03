import { useState, useEffect } from "react";
import { useDisclosure } from "@chakra-ui/react";
import { IncomeService, ExpenseService, AccountService } from "../services/api";

// Função helper para disparar evento de atualização de dados
const triggerDataUpdate = () => {
  // Disparar evento customizado
  window.dispatchEvent(new CustomEvent('dataUpdated'));
  
  // Também usar localStorage para comunicação entre abas
  localStorage.setItem('dataUpdated', Date.now().toString());
  localStorage.removeItem('dataUpdated');
};

export function useAccountTransactions(selectedAccount, toast, onAccountUpdate, deps = []) {
  const [accountIncomes, setAccountIncomes] = useState([]);
  const [accountExpenses, setAccountExpenses] = useState([]);

  const {
    isOpen: isIncomeOpen,
    onOpen: onOpenIncome,
    onClose: onCloseIncome,
  } = useDisclosure();

  const {
    isOpen: isExpenseOpen,
    onOpen: onOpenExpense,
    onClose: onCloseExpense,
  } = useDisclosure();

  // Função para atualizar o saldo da conta
  const refreshAccountBalance = async () => {
    if (selectedAccount && onAccountUpdate) {
      try {
        const updatedAccount = await AccountService.getAccountById(selectedAccount.id);
        onAccountUpdate(updatedAccount);
      } catch (error) {
        console.error('Erro ao atualizar saldo da conta:', error);
      }
    }
  };

  useEffect(() => {
    const fetchTransactions = async () => {
      if (selectedAccount) {
        try {
          const [incomes, expenses] = await Promise.all([
            IncomeService.getIncomesByAccountId(selectedAccount.id),
            ExpenseService.getAllExpenses(),
          ]);
          setAccountIncomes(incomes);
          setAccountExpenses(expenses.filter(e => e.accountId === selectedAccount.id));
        } catch (error) {
          toast({
            title: 'Error fetching transactions',
            description: error.message || 'Could not load transactions for this account.',
            status: 'error',
            duration: 3000,
            isClosable: true,
          });
        }
      }
    };
    fetchTransactions();
  }, [selectedAccount, toast, ...(deps || [])]);

  const addIncome = async (incomeData) => {
    try {
      const response = await IncomeService.createIncome(incomeData);
      setAccountIncomes(prev => [...prev, response]);
      
      // Atualizar o saldo da conta
      await refreshAccountBalance();

      // Disparar evento de atualização de dados
      triggerDataUpdate();

      toast({
        title: 'Income added',
        status: 'success',
        duration: 3000,
        isClosable: true,
      });

      return response.data;
    } catch (error) {
      toast({
        title: 'Failed to add income',
        description: error.message,
        status: 'error',
        duration: 3000,
        isClosable: true,
      });
      throw error;
    }
  };

  const deleteIncome = async (incomeId) => {
    try {
      await IncomeService.deleteIncome(incomeId);
      setAccountIncomes(prev => prev.filter(inc => inc.id !== incomeId));
      
      // Atualizar o saldo da conta
      await refreshAccountBalance();

      // Disparar evento de atualização de dados
      triggerDataUpdate();
      
      toast({
        title: 'Income deleted',
        status: 'success',
        duration: 3000,
        isClosable: true,
      });
    } catch (error) {
      toast({
        title: 'Failed to delete income',
        description: error.message,
        status: 'error',
        duration: 3000,
        isClosable: true,
      });
    }
  };

  const addExpense = async (expenseData) => {
    try {
      const response = await ExpenseService.createExpense(expenseData);
      setAccountExpenses(prev => [...prev, response]);
      
      // Atualizar o saldo da conta
      await refreshAccountBalance();

      // Disparar evento de atualização de dados
      triggerDataUpdate();

      toast({
        title: 'Expense added',
        status: 'success',
        duration: 3000,
        isClosable: true,
      });

      return response.data;
    } catch (error) {
      toast({
        title: 'Failed to add expense',
        description: error.message,
        status: 'error',
        duration: 3000,
        isClosable: true,
      });
      throw error;
    }
  };

  const deleteExpense = async (expenseId) => {
    try {
      await ExpenseService.deleteExpense(expenseId);
      setAccountExpenses(prev => prev.filter(exp => exp.id !== expenseId));
      
      // Atualizar o saldo da conta
      await refreshAccountBalance();

      // Disparar evento de atualização de dados
      triggerDataUpdate();
      
      toast({
        title: 'Expense deleted',
        status: 'success',
        duration: 3000,
        isClosable: true,
      });
    } catch (error) {
      toast({
        title: 'Failed to delete expense',
        description: error.message,
        status: 'error',
        duration: 3000,
        isClosable: true,
      });
    }
  };

  return {
    accountIncomes,
    accountExpenses,
    deleteIncome,
    deleteExpense,
    addIncome,
    addExpense,
    isIncomeOpen,
    onOpenIncome,
    onCloseIncome,
    isExpenseOpen,
    onOpenExpense,
    onCloseExpense
  };
}
