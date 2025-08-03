import React, { useMemo, useState } from 'react';
import {
  Box, VStack, HStack, Grid, useDisclosure, useToast, Select, Text
} from '@chakra-ui/react';
import { useAccountTransactions } from '../../hooks/useAccountTransactions';

import TransactionOverviewCard from './TransactionOverviewCard';
import TransactionStatCard from './TransactionStatCard';
import TransactionCarousel from './TransactionCarousel';
import AddIncomeModal from '../../modals/AddIncomeModal';
import AddExpenseModal from '../../modals/AddExpenseModal';
import IncomeListModal from '../../modals/IncomeListModal';
import ExpenseListModal from '../../modals/ExpenseListModal';
import { AddIncomeButton, AddExpenseButton } from '../CustomButtons';
import { safeAmount } from './helpers';
import { FiTrendingUp, FiTrendingDown } from 'react-icons/fi';
import { groupByDay, groupByMonth, groupByYear } from '../../utils/dateUtils';

export default function TransactionSection({ selectedAccount, onAccountUpdate }) {
  if (!selectedAccount) return null;
  const [selectedPeriod, setSelectedPeriod] = useState('month');
  const toast = useToast();

  const {
    accountIncomes = [],
    accountExpenses = [],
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
  } = useAccountTransactions(selectedAccount, toast, onAccountUpdate);

  const {
    isOpen: isIncomeListModalOpen,
    onOpen: onOpenIncomeListModal,
    onClose: onCloseIncomeListModal
  } = useDisclosure();

  const {
    isOpen: isExpenseListModalOpen,
    onOpen: onOpenExpenseListModal,
    onClose: onCloseExpenseListModal
  } = useDisclosure();

  const groupFn = useMemo(() => {
    if (selectedPeriod === 'day') return groupByDay;
    if (selectedPeriod === 'year') return groupByYear;
    return groupByMonth;
  }, [selectedPeriod]);

  const groupedIncomes = useMemo(() => groupFn(accountIncomes), [accountIncomes, groupFn]);
  const groupedExpenses = useMemo(() => groupFn(accountExpenses), [accountExpenses, groupFn]);

  // FIX: Calcular latestKey baseado em ambos incomes e expenses
  const latestKey = useMemo(() => {
    const incomeKeys = Object.keys(groupedIncomes);
    const expenseKeys = Object.keys(groupedExpenses);
    const allKeys = [...new Set([...incomeKeys, ...expenseKeys])].sort();
    return allKeys[allKeys.length - 1]; // Último período com qualquer transação
  }, [groupedIncomes, groupedExpenses]);

  const currentIncomeGroup = groupedIncomes[latestKey] || [];
  const currentExpenseGroup = groupedExpenses[latestKey] || [];

  const totalIncomeNum = currentIncomeGroup.reduce((sum, i) => sum + safeAmount(i?.amount), 0);
  const totalExpenseNum = currentExpenseGroup.reduce((sum, e) => sum + safeAmount(e?.amount), 0);
  const balanceNum = safeAmount(selectedAccount.balance);

  const totalIncome = totalIncomeNum.toFixed(2);
  const totalExpense = totalExpenseNum.toFixed(2);
  const balance = balanceNum.toFixed(2);

  return (
    <Box maxW="4xl" mx="auto" px={4}>
      <VStack spacing={8} align="stretch">
        <TransactionOverviewCard accountName={selectedAccount.name} balance={balance} />

        <HStack spacing={4} justify="center">
          <AddIncomeButton onClick={onOpenIncome} />
          <AddExpenseButton onClick={onOpenExpense} />
        </HStack>

        <Box>
          <Text fontSize="md" mb={1}>Group transactions by:</Text>
          <Select value={selectedPeriod} onChange={(e) => setSelectedPeriod(e.target.value)} maxW="200px">
            <option value="day">Day</option>
            <option value="month">Month</option>
            <option value="year">Year</option>
          </Select>
        </Box>

        <Grid templateColumns={{ base: "1fr", md: "1fr 1fr" }} gap={6}>
          <TransactionStatCard
            type="income"
            icon={FiTrendingUp}
            total={totalIncome}
            count={currentIncomeGroup.length}
          />
          <TransactionStatCard
            type="expense"
            icon={FiTrendingDown}
            total={totalExpense}
            count={currentExpenseGroup.length}
          />
        </Grid>

        <Grid templateColumns={{ base: "1fr", lg: "1fr 1fr" }} gap={8}>
          <TransactionCarousel
            title="Recent Incomes"
            type="income"
            items={accountIncomes}
            onDelete={deleteIncome}
            onOpenListModal={onOpenIncomeListModal}
          />
          <TransactionCarousel
            title="Recent Expenses"
            type="expense"
            items={accountExpenses}
            onDelete={deleteExpense}
            onOpenListModal={onOpenExpenseListModal}
          />
        </Grid>

        <AddIncomeModal
          isOpen={isIncomeOpen}
          onClose={onCloseIncome}
          accountId={selectedAccount.id}
          addIncome={addIncome}
        />

        <AddExpenseModal
          isOpen={isExpenseOpen}
          onClose={onCloseExpense}
          accountId={selectedAccount.id}
          addExpense={addExpense}
        />

        <IncomeListModal
          isOpen={isIncomeListModalOpen}
          onClose={onCloseIncomeListModal}
          incomes={accountIncomes}
          onDelete={deleteIncome}
        />

        <ExpenseListModal
          isOpen={isExpenseListModalOpen}
          onClose={onCloseExpenseListModal}
          expenses={accountExpenses}
          onDelete={deleteExpense}
        />
      </VStack>
    </Box>
  );
}
