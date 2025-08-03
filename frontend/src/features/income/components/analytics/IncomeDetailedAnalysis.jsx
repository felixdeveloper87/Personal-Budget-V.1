import React from 'react';
import {
  VStack,
  Text,
  Grid,
  Box,
  useColorModeValue
} from '@chakra-ui/react';

export default function IncomeDetailedAnalysis({ stats, categoryData, selectedPeriod }) {
  const blueBgColor = useColorModeValue('blue.50', 'blue.900');
  const blueBorderColor = useColorModeValue('blue.200', 'blue.600');
  const greenBgColor = useColorModeValue('green.50', 'green.900');
  const greenBorderColor = useColorModeValue('green.200', 'green.600');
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
            📈 Growth Trend
          </Text>
          <Text fontSize="sm" color="blue.600">
            {stats.growth >= 0
              ? `Your income grew ${stats.growth.toFixed(1)}% compared to the previous period. Keep it up!`
              : `Your income decreased ${Math.abs(stats.growth).toFixed(1)}% compared to the previous period. Consider diversifying your income sources.`}
          </Text>
        </Box>

        <Box
          p={6}
          borderRadius="xl"
          bg={greenBgColor}
          border="1px solid"
          borderColor={greenBorderColor}
        >
          <Text fontSize="md" fontWeight="bold" mb={3} color="green.700">
            💰 Dominant Category
          </Text>
          <Text fontSize="sm" color="green.600">
            {categoryData.length > 0
              ? `${categoryData[0].name} represents ${categoryData[0].percentage.toFixed(1)}% of your total income.`
              : 'Add more incomes to see detailed analysis.'}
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
            Based on your history, a realistic goal would be to increase your income by 10-15% in the next period.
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
            📊 Consistency
          </Text>
          <Text fontSize="sm" color="orange.600">
            You record an average of {((stats.count || 0) / (selectedPeriod === '1year' ? 12 : 6)).toFixed(1)} incomes per month.
            {((stats.count || 0) / (selectedPeriod === '1year' ? 12 : 6)) >= 4
              ? ' Excellent consistency!'
              : ' Try to be more consistent in recording.'}
          </Text>
        </Box>
      </Grid>
    </VStack>
  );
}