import React from 'react';
import { Alert, AlertIcon, AlertTitle, AlertDescription, Box } from '@chakra-ui/react';
import { formatCurrency } from '../../utils/formatters';

export default function BudgetAlert({ exceedsAvailable, recommendedMonthlySavings, availableMonthlySavings }) {
  if (!exceedsAvailable) return null;

  return (
    <Alert status="warning" borderRadius="md">
      <AlertIcon />
      <Box>
        <AlertTitle>Budget Alert!</AlertTitle>
        <AlertDescription>
          Your recommended savings of {formatCurrency(recommendedMonthlySavings)} exceeds your available monthly amount of {formatCurrency(availableMonthlySavings)}. 
          Consider adjusting your savings rate or reviewing your expenses.
        </AlertDescription>
      </Box>
    </Alert>
  );
}