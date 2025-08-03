import React from 'react';
import { SimpleGrid, Box, Text, useColorModeValue } from '@chakra-ui/react';
import { FiDollarSign, FiTarget, FiTrendingUp, FiPieChart } from 'react-icons/fi';
import StatCard from '../shared/StatCard';
import { formatCurrency } from '../../utils/formatters';

export default function FinancialOverview({
  availableMonthlySavings = 0,
  totalMonthlyContributions = 0,
  totalGoalValue = 0,
  goalsCount = 0
}) {
  const remainingMonthlySavings = availableMonthlySavings - totalMonthlyContributions;
  const bgColor = useColorModeValue('gray.50', 'gray.800');

  return (
    <Box p={4} bg={bgColor} borderRadius="lg">
      <Text fontSize="lg" fontWeight="bold" mb={4} color="gray.700">
        Financial Overview
      </Text>
      <SimpleGrid columns={{ base: 1, md: 2, lg: 4 }} spacing={4}>
        <StatCard
          icon={FiDollarSign}
          label="Available Monthly"
          value={formatCurrency(availableMonthlySavings)}
          color="green"
          helpText="Based on income/expenses"
        />
        <StatCard
          icon={FiTarget}
          label="Allocated to Goals"
          value={formatCurrency(totalMonthlyContributions)}
          color="blue"
          helpText="Monthly contributions"
        />
        <StatCard
          icon={FiTrendingUp}
          label="Remaining Available"
          value={formatCurrency(remainingMonthlySavings)}
          color={remainingMonthlySavings >= 0 ? "purple" : "red"}
          helpText="Unallocated savings"
        />
        <StatCard
          icon={FiPieChart}
          label="Total Goal Value"
          value={formatCurrency(totalGoalValue)}
          color="orange"
          helpText={`${goalsCount} active goal${goalsCount !== 1 ? 's' : ''}`}
        />
      </SimpleGrid>
    </Box>
  );
}