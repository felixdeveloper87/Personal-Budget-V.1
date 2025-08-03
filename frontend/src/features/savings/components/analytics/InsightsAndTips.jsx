import React from 'react';
import {
  VStack, HStack, Box, Text, Icon, SimpleGrid, Alert, AlertIcon,
  useColorModeValue
} from '@chakra-ui/react';
import { FiTrendingUp, FiClock, FiTarget, FiZap } from 'react-icons/fi';
import { formatCurrency } from '../../utils/formatters';

export default function InsightsAndTips({ doublingYears, investmentReturn }) {
  const bgColor = useColorModeValue('white', 'gray.700');
  const borderColor = useColorModeValue('gray.200', 'gray.600');

  const insights = [
    {
      icon: FiClock,
      title: "Time is Your Friend",
      description: `With a ${investmentReturn}% return, your money doubles every ${doublingYears} years through compound interest.`,
      color: "blue"
    },
    {
      icon: FiTrendingUp,
      title: "Start Early",
      description: "Starting to save 10 years earlier can result in 2-3x more wealth at retirement.",
      color: "green"
    },
    {
      icon: FiTarget,
      title: "Consistency Matters",
      description: "Regular monthly contributions are more effective than irregular large deposits.",
      color: "purple"
    },
    {
      icon: FiZap,
      title: "Automate Savings",
      description: "Set up automatic transfers to make saving effortless and consistent.",
      color: "orange"
    }
  ];

  const tips = [
    "Increase your savings rate by 1% each year",
    "Review and rebalance your portfolio annually",
    "Consider tax-advantaged accounts first",
    "Don't try to time the market",
    "Keep 3-6 months of expenses in emergency fund",
    "Invest in low-cost index funds for long-term growth"
  ];

  return (
    <VStack spacing={6} align="stretch">
      {/* Key Insights */}
      <Box>
        <Text fontSize="lg" fontWeight="bold" mb={4}>Key Insights</Text>
        <SimpleGrid columns={{ base: 1, md: 2 }} spacing={4}>
          {insights.map((insight, index) => (
            <Box
              key={index}
              p={4}
              bg={bgColor}
              borderRadius="md"
              border="1px"
              borderColor={borderColor}
            >
              <HStack spacing={3} align="start">
                <Icon as={insight.icon} color={`${insight.color}.500`} boxSize={5} mt={1} />
                <VStack align="start" spacing={1}>
                  <Text fontWeight="bold">{insight.title}</Text>
                  <Text fontSize="sm" color="gray.500">
                    {insight.description}
                  </Text>
                </VStack>
              </HStack>
            </Box>
          ))}
        </SimpleGrid>
      </Box>

      {/* Professional Tips */}
      <Box>
        <Text fontSize="lg" fontWeight="bold" mb={4}>Professional Tips</Text>
        <VStack spacing={3} align="stretch">
          {tips.map((tip, index) => (
            <Alert key={index} status="info" variant="left-accent">
              <AlertIcon />
              <Text fontSize="sm">{tip}</Text>
            </Alert>
          ))}
        </VStack>
      </Box>

      {/* Disclaimer */}
      <Alert status="warning" variant="subtle">
        <AlertIcon />
        <Box>
          <Text fontSize="sm">
            <strong>Disclaimer:</strong> This tool provides estimates based on your inputs. 
            Actual investment returns may vary. Consider consulting with a financial advisor 
            for personalized investment advice.
          </Text>
        </Box>
      </Alert>
    </VStack>
  );
}