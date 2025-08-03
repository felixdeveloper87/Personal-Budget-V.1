import React from 'react';
import {
  VStack, HStack, Box, Text, Slider, SliderTrack, SliderFilledTrack,
  SliderThumb, Stat, StatLabel, StatNumber, StatHelpText, SimpleGrid,
  useColorModeValue
} from '@chakra-ui/react';
import { formatCurrency, formatPercentage } from '../../utils/formatters';

export default function SavingsCalculator({
  savingsRate,
  setSavingsRate,
  investmentReturn,
  setInvestmentReturn,
  timeHorizon,
  setTimeHorizon,
  monthlyIncome,
  recommendedMonthlySavings,
  totalContributed,
  totalInterest,
  finalValue
}) {
  const bgColor = useColorModeValue('white', 'gray.700');
  const borderColor = useColorModeValue('gray.200', 'gray.600');

  return (
    <VStack spacing={6} align="stretch">
      {/* Controls */}
      <SimpleGrid columns={{ base: 1, md: 3 }} spacing={6}>
        <Box p={4} bg={bgColor} borderRadius="md" border="1px" borderColor={borderColor}>
          <VStack spacing={3}>
            <Text fontWeight="bold">Savings Rate</Text>
            <Text fontSize="2xl" color="blue.500">{savingsRate}%</Text>
            <Slider
              value={savingsRate}
              onChange={setSavingsRate}
              min={1}
              max={50}
              step={1}
              colorScheme="blue"
            >
              <SliderTrack>
                <SliderFilledTrack />
              </SliderTrack>
              <SliderThumb />
            </Slider>
            <Text fontSize="sm" color="gray.500">
              {formatCurrency(recommendedMonthlySavings)}/month
            </Text>
          </VStack>
        </Box>

        <Box p={4} bg={bgColor} borderRadius="md" border="1px" borderColor={borderColor}>
          <VStack spacing={3}>
            <Text fontWeight="bold">Investment Return</Text>
            <Text fontSize="2xl" color="green.500">{investmentReturn}%</Text>
            <Slider
              value={investmentReturn}
              onChange={setInvestmentReturn}
              min={1}
              max={15}
              step={0.5}
              colorScheme="green"
            >
              <SliderTrack>
                <SliderFilledTrack />
              </SliderTrack>
              <SliderThumb />
            </Slider>
            <Text fontSize="sm" color="gray.500">Annual return</Text>
          </VStack>
        </Box>

        <Box p={4} bg={bgColor} borderRadius="md" border="1px" borderColor={borderColor}>
          <VStack spacing={3}>
            <Text fontWeight="bold">Time Horizon</Text>
            <Text fontSize="2xl" color="purple.500">{timeHorizon} years</Text>
            <Slider
              value={timeHorizon}
              onChange={setTimeHorizon}
              min={1}
              max={40}
              step={1}
              colorScheme="purple"
            >
              <SliderTrack>
                <SliderFilledTrack />
              </SliderTrack>
              <SliderThumb />
            </Slider>
            <Text fontSize="sm" color="gray.500">Investment period</Text>
          </VStack>
        </Box>
      </SimpleGrid>

      {/* Results */}
      <SimpleGrid columns={{ base: 1, md: 3 }} spacing={4}>
        <Stat textAlign="center" p={4} bg={bgColor} borderRadius="md" border="1px" borderColor={borderColor}>
          <StatLabel>Total Contributed</StatLabel>
          <StatNumber color="blue.500">{formatCurrency(totalContributed)}</StatNumber>
          <StatHelpText>Your investments</StatHelpText>
        </Stat>
        <Stat textAlign="center" p={4} bg={bgColor} borderRadius="md" border="1px" borderColor={borderColor}>
          <StatLabel>Interest Earned</StatLabel>
          <StatNumber color="green.500">{formatCurrency(totalInterest)}</StatNumber>
          <StatHelpText>Compound growth</StatHelpText>
        </Stat>
        <Stat textAlign="center" p={4} bg={bgColor} borderRadius="md" border="1px" borderColor={borderColor}>
          <StatLabel>Final Value</StatLabel>
          <StatNumber color="purple.500">{formatCurrency(finalValue)}</StatNumber>
          <StatHelpText>Total portfolio</StatHelpText>
        </Stat>
      </SimpleGrid>
    </VStack>
  );
}