import React from 'react';
import { SimpleGrid, Box, Text, useColorModeValue } from '@chakra-ui/react';
import { FiDollarSign, FiTrendingUp, FiTarget, FiActivity } from 'react-icons/fi';
import StatCard from '../shared/StatCard';
import { formatCurrency } from '../../utils/formatters';

export default function AnalyticsOverview({
  availableMonthlySavings = 0,
  recommendedMonthlySavings = 0,
  finalValue = 0,
  totalInterest = 0,
  savingsRate = 0,
  timeHorizon = 0
}) {
  const bgColor = useColorModeValue('gray.50', 'gray.800');

  return (
    <Box p={4} bg={bgColor} borderRadius="lg">
      <Text fontSize="lg" fontWeight="bold" mb={4} color="gray.700">
        Savings Analytics Overview
      </Text>
      <SimpleGrid columns={{ base: 1, md: 2, lg: 4 }} spacing={4}>
        <StatCard
          icon={FiDollarSign}
          label="Available Monthly"
          value={formatCurrency(availableMonthlySavings)}
          color="green"
          helpText="Based on current income/expenses"
        />
        <StatCard
          icon={FiTarget}
          label="Recommended Savings"
          value={formatCurrency(recommendedMonthlySavings)}
          color="blue"
          helpText={`${savingsRate}% of available amount`}
        />
        <StatCard
          icon={FiTrendingUp}
          label="Projected Value"
          value={formatCurrency(finalValue)}
          color="purple"
          helpText={`After ${timeHorizon} year${timeHorizon !== 1 ? 's' : ''}`}
        />
        <StatCard
          icon={FiActivity}
          label="Interest Earned"
          value={formatCurrency(totalInterest)}
          color="orange"
          helpText="Compound growth benefit"
        />
      </SimpleGrid>
    </Box>
  );
}