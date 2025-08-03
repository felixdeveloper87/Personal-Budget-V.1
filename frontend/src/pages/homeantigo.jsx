import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import { Box, Text, VStack, useDisclosure, HStack, useToast, Button } from '@chakra-ui/react';
import { useAuth } from '../context/AuthContext';
import { useAccounts } from '../context/BankAccountContext';
import {
  BankAccountButton,
  AddBankAccountButton,
  AddIncomeButton,
  AddExpenseButton
} from "../components/CustomButtons";
import AddAccountModal from "../modals/AddAccountModal";
import AddExpenseModal from '../modals/AddExpenseModal';
import AddIncomeModal from '../modals/AddIncomeModal';
import { ConfirmDialog } from '../modals/ConfirmDialog';
import { AccountService, IncomeService, ExpenseService } from '../services/api';

const Home = () => {
  const { user, isAuthenticated } = useAuth();
  const { accounts, setAccounts } = useAccounts();
  const [selectedAccount, setSelectedAccount] = useState(null);
  const [accountIncomes, setAccountIncomes] = useState([]);
  const [accountExpenses, setAccountExpenses] = useState([]);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [accountToDelete, setAccountToDelete] = useState(null);
  const [isDeleteIncomeDialogOpen, setIsDeleteIncomeDialogOpen] = useState(false);
  const [isDeleteExpenseDialogOpen, setIsDeleteExpenseDialogOpen] = useState(false);
  const [incomeToDelete, setIncomeToDelete] = useState(null);
  const [expenseToDelete, setExpenseToDelete] = useState(null);
  const toast = useToast();
  const {
    isOpen: isIncomeOpen,
    onOpen: onOpenIncome,
    onClose: onCloseIncome
  } = useDisclosure();

  const {
    isOpen: isExpenseOpen,
    onOpen: onOpenExpense,
    onClose: onCloseExpense
  } = useDisclosure();

  const confirmDeleteIncome = (income) => {
    setIncomeToDelete(income);
    setIsDeleteIncomeDialogOpen(true);
  };

  const confirmDeleteExpense = (expense) => {
    setExpenseToDelete(expense);
    setIsDeleteExpenseDialogOpen(true);
  };

  useEffect(() => {
    const fetchTransactions = async () => {
      if (selectedAccount) {
        try {
          const [incomes, expenses] = await Promise.all([
            IncomeService.getIncomesByAccountId(selectedAccount.id),
            ExpenseService.getAllExpenses() // ou um método específico por conta, se houver
          ]);
          setAccountIncomes(incomes);
          // Filtra as despesas por conta (caso não tenha endpoint específico):
          const filteredExpenses = expenses.filter(e => e.accountId === selectedAccount.id);
          setAccountExpenses(filteredExpenses);
        } catch (error) {
          console.error("🔥 Erro real ao buscar transações:", error);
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
  }, [selectedAccount, isIncomeOpen, isExpenseOpen]);


  const handleDeleteAccount = async () => {
    if (!accountToDelete) return;
    try {
      await AccountService.deleteAccount(accountToDelete.id);
      setAccounts(prev => prev.filter(acc => acc.id !== accountToDelete.id));
      if (selectedAccount?.id === accountToDelete.id) {
        setSelectedAccount(null);
      }
      toast({
        title: 'Account deleted',
        description: `"${accountToDelete.name}" has been successfully removed.`,
        status: 'success',
        duration: 3000,
        isClosable: true,
        position: "top"
      });
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to delete account.',
        status: 'error',
        duration: 3000,
        isClosable: true,
        position: "top"
      });
    } finally {
      setIsConfirmOpen(false);
      setAccountToDelete(null);
    }
  };

  const handleDeleteIncome = async () => {
    if (!incomeToDelete) return;
    try {
      await IncomeService.deleteIncome(incomeToDelete.id);
      setAccountIncomes(prev => prev.filter(inc => inc.id !== incomeToDelete.id));
      toast({
        title: 'Income deleted',
        status: 'success',
        duration: 3000,
        isClosable: true,
      });
    } catch (error) {
      toast({
        title: 'Failed to delete income',
        status: 'error',
        duration: 3000,
        isClosable: true,
      });
    } finally {
      setIsDeleteIncomeDialogOpen(false);
      setIncomeToDelete(null);
    }
  };

  const handleDeleteExpense = async () => {
    if (!expenseToDelete) return;
    try {
      await ExpenseService.deleteExpense(expenseToDelete.id);
      setAccountExpenses(prev => prev.filter(inc => inc.id !== expenseToDelete.id));
      toast({
        title: 'Expense deleted',
        status: 'success',
        duration: 3000,
        isClosable: true,
      });
    } catch (error) {
      toast({
        title: 'Failed to delete expense',
        status: 'error',
        duration: 3000,
        isClosable: true,
      });
    } finally {
      setIsDeleteExpenseDialogOpen(false);
      setExpenseToDelete(null);
    }
  };

  const {
    isOpen: isAddAccountOpen,
    onOpen: onOpenAddAccount,
    onClose: onCloseAddAccount
  } = useDisclosure();


  return (
    <>
      <Header />
      <Box p={6}>
        <VStack align="start" spacing={4}>
          <Text fontSize="2xl">Welcome to Personal Budget</Text>
          <Text fontSize="md" color="gray.600">Easily manage your Budget.</Text>

          {isAuthenticated ? (
            <>
              <Text fontSize="lg">Hello, {user?.username}!</Text>
              <AddBankAccountButton onClick={onOpenAddAccount} />

              <HStack spacing={3} mt={4} flexWrap="wrap">
                {accounts.map(account => (
                  <BankAccountButton
                    key={account.id}
                    name={account.name}
                    onClick={() => setSelectedAccount(account)}
                    onDelete={() => {
                      setAccountToDelete(account);
                      setIsConfirmOpen(true);
                    }}
                  />
                ))}
              </HStack>

              {selectedAccount && (
                <Box mt={4}>
                  <Text fontSize="lg" mb={2}>Selected Account: {selectedAccount.name}</Text>
                  <Text fontSize="md" mb={2}>
                    Current Balance: £{(
                      accountIncomes.reduce((sum, income) => sum + income.amount, 0) -
                      accountExpenses.reduce((sum, expense) => sum + expense.amount, 0)
                    ).toFixed(2)}
                  </Text>

                  <HStack spacing={4}>
                    <AddIncomeButton onClick={onOpenIncome} />
                    <AddExpenseButton onClick={onOpenExpense} />
                  </HStack>
                  <Box mt={6}>
                    <Text fontSize="md" fontWeight="bold" mb={2}>Incomes:</Text>
                    {accountIncomes.length === 0 ? (
                      <Text color="gray.500">No incomes found.</Text>
                    ) : (
                      <VStack align="start" spacing={3}>
                        {accountIncomes.map((income) => (
                          <Box
                            key={income.id}
                            p={3}
                            borderWidth="1px"
                            borderRadius="md"
                            w="100%"
                            bg="gray.50"
                          >
                            <Text><strong>Source:</strong> {income.source}</Text>
                            <Text><strong>Amount:</strong> £{income.amount.toFixed(2)}</Text>
                            <Text><strong>Date:</strong> {income.date}</Text>
                            <Text><strong>Category:</strong> {income.category}</Text>

                            {/* Botões de ação */}
                            <HStack spacing={2} mt={2}>
                              {/* <Button
                                size="sm"
                                colorScheme="blue"
                                onClick={() => openEditIncomeModal(income)}
                              >
                                Edit
                              </Button> */}
                              <Button
                                size="sm"
                                colorScheme="red"
                                onClick={() => confirmDeleteIncome(income)}
                              >
                                Delete
                              </Button>
                            </HStack>
                          </Box>
                        ))}
                      </VStack>
                    )}

                  </Box>
                  <Box mt={6}>
                    <Text fontSize="md" fontWeight="bold" mb={2}>Expenses:</Text>
                    {accountExpenses.length === 0 ? (
                      <Text color="gray.500">No expenses found.</Text>
                    ) : (
                      <VStack align="start" spacing={3}>
                        {accountExpenses.map((expense) => (
                          <Box
                            key={expense.id}
                            p={3}
                            borderWidth="1px"
                            borderRadius="md"
                            w="100%"
                            bg="red.50"
                          >
                            <Text><strong>Description:</strong> {expense.description}</Text>
                            <Text><strong>Amount:</strong> £{expense.amount.toFixed(2)}</Text>
                            <Text><strong>Date:</strong> {expense.date}</Text>
                            <Text><strong>Category:</strong> {expense.category}</Text>
                            <Text><strong>Payment Method:</strong> {expense.paymentMethod}</Text>
                            <HStack spacing={2} mt={2}>
                              {/* <Button
                                size="sm"
                                colorScheme="blue"
                                onClick={() => openEditIncomeModal(income)}
                              >
                                Edit
                              </Button> */}
                              <Button
                                size="sm"
                                colorScheme="red"
                                onClick={() => confirmDeleteExpense(expense)}
                              >
                                Delete
                              </Button>
                            </HStack>
                          </Box>
                        ))}
                      </VStack>
                    )}
                  </Box>
                </Box>

              )}
            </>
          ) : (
            <Text color="gray.500">Please log in to get started.</Text>
          )}
        </VStack>
      </Box>

      {/* Modals */}
      <AddAccountModal isOpen={isAddAccountOpen} onClose={onCloseAddAccount} />
      {selectedAccount && (
        <>
          <AddIncomeModal
            isOpen={isIncomeOpen}
            onClose={onCloseIncome}
            accountId={selectedAccount.id}
          />
          <AddExpenseModal
            isOpen={isExpenseOpen}
            onClose={onCloseExpense}
            accountId={selectedAccount.id}
          />
        </>
      )}
      <ConfirmDialog
        isOpen={isConfirmOpen}
        onClose={() => setIsConfirmOpen(false)}
        onConfirm={handleDeleteAccount}
        title="Delete Account"
        message={`Are you sure you want to delete the account "${accountToDelete?.name}"? This action cannot be undone.`}
      />
      <ConfirmDialog
        isOpen={isDeleteIncomeDialogOpen}
        onClose={() => setIsDeleteIncomeDialogOpen(false)}
        onConfirm={handleDeleteIncome}
        title="Delete Income"
        message={`Are you sure you want to delete the income "${incomeToDelete?.source}"? This action cannot be undone.`}
      />
      <ConfirmDialog
        isOpen={isDeleteExpenseDialogOpen}
        onClose={() => setIsDeleteExpenseDialogOpen(false)}
        onConfirm={handleDeleteExpense}
        title="Delete Expense"
        message={`Are you sure you want to delete the expense "${expenseToDelete?.description}"? This action cannot be undone.`}
      />


    </>
  );
};

export default Home;
