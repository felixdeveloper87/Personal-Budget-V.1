import React from 'react';
import {
  VStack,
  Text,
  Grid,
  Box,
  useColorModeValue
} from '@chakra-ui/react';

export default function ExpenseDetailedAnalysis({ stats, categoryData, selectedPeriod }) {
  const blueBgColor = useColorModeValue('blue.50', 'blue.900');
  const blueBorderColor = useColorModeValue('blue.200', 'blue.600');
  const redBgColor = useColorModeValue('red.50', 'red.900');
  const redBorderColor = useColorModeValue('red.200', 'red.600');
  const purpleBgColor = useColorModeValue('purple.50', 'purple.900');
  const purpleBorderColor = useColorModeValue('purple.200', 'purple.600');
  const orangeBgColor = useColorModeValue('orange.50', 'orange.900');
  const orangeBorderColor = useColorModeValue('orange.200', 'orange.600');

  return (
    <VStack spacing={6} align="stretch">
      <Text fontSize="lg" fontWeight="bold">
        Detailed Analysis
      </Text>

      <Grid templateColumns={{ base: "1fr", md: "repeat(2, 1fr)" }} gap={6}>
        <Box
          p={6}
          borderRadius="xl"
          bg={blueBgColor}
          border="1px solid"
          borderColor={blueBorderColor}
        >
          <Text fontSize="md" fontWeight="bold" mb={3} color="blue.700">
            📈 Spending Trend
          </Text>
          <Text fontSize="sm" color="blue.600">
            {stats.growth >= 0
              ? `Your expenses increased ${stats.growth.toFixed(1)}% compared to the previous period. Consider reviewing your spending habits.`
              : `Your expenses decreased ${Math.abs(stats.growth).toFixed(1)}% compared to the previous period. Great job on reducing costs!`}
          </Text>
        </Box>

        <Box
          p={6}
          borderRadius="xl"
          bg={redBgColor}
          border="1px solid"
          borderColor={redBorderColor}
        >
          <Text fontSize="md" fontWeight="bold" mb={3} color="red.700">
            💸 Highest Category
          </Text>
          <Text fontSize="sm" color="red.600">
            {categoryData.length > 0
              ? `${categoryData[0].name} represents ${categoryData[0].percentage.toFixed(1)}% of your total expenses.`
              : 'Add more expenses to see detailed analysis.'}
          </Text>
        </Box>

        <Box
          p={6}
          borderRadius="xl"
          bg={purpleBgColor}
          border="1px solid"
          borderColor={purpleBorderColor}
        >
          <Text fontSize="md" fontWeight="bold" mb={3} color="purple.700">
            🎯 Suggested Goal
          </Text>
          <Text fontSize="sm" color="purple.600">
            Based on your history, try to reduce your expenses by 5-10% in the next period by optimizing your largest spending categories.
          </Text>
        </Box>

        <Box
          p={6}
          borderRadius="xl"
          bg={orangeBgColor}
          border="1px solid"
          borderColor={orangeBorderColor}
        >
          <Text fontSize="md" fontWeight="bold" mb={3} color="orange.700">
            📊 Spending Frequency
          </Text>
          <Text fontSize="sm" color="orange.600">
            You record an average of {((stats.count || 0) / (selectedPeriod === '1year' ? 12 : 6)).toFixed(1)} expenses per month.
            {((stats.count || 0) / (selectedPeriod === '1year' ? 12 : 6)) >= 10
              ? ' High spending frequency - consider budgeting.'
              : ' Moderate spending frequency.'}
          </Text>
        </Box>
      </Grid>
    </VStack>
  );
}