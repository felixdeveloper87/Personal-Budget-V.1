import React, { useState } from 'react';
import {
  VStack, HStack, Box, Text, Table, Thead, Tbody, Tr, Th, Td,
  Badge, useColorModeValue, Icon, Flex, Button, Tooltip,
  Alert, AlertIcon, Stat, StatLabel, StatNumber, StatHelpText,
  SimpleGrid, Progress, Divider
} from '@chakra-ui/react';
import { 
  FiTrendingUp, FiTrendingDown, FiInfo, FiBarChart2, 
  FiDollarSign, FiPercent, FiCalendar, FiTarget, FiShield 
} from 'react-icons/fi';
import { formatCurrency, formatPercentage } from '../../utils/formatters';

export default function ScenariosAnalysis({ scenarioComparisons = [] }) {
  const [selectedScenario, setSelectedScenario] = useState(null);
  const bgColor = useColorModeValue('white', 'gray.800');
  const borderColor = useColorModeValue('gray.200', 'gray.700');
  const hoverBg = useColorModeValue('gray.50', 'gray.700');
  const textColor = useColorModeValue('gray.700', 'gray.200');
  const mutedColor = useColorModeValue('gray.500', 'gray.400');

  // Normalize scenario data to ensure consistency
  const normalizedScenarios = scenarioComparisons.map(scenario => ({
    ...scenario,
    name: scenario.label || scenario.name,
    savingsRate: scenario.rate,
    expectedReturn: scenario.return,
    finalValue: scenario.futureValue || scenario.finalValue,
    totalInterest: scenario.interestEarned || scenario.totalInterest,
    totalContributed: scenario.totalContributed,
    monthlyAmount: scenario.monthlyAmount
  }));

  const getScenarioConfig = (scenario) => {
    const scenarioName = scenario.name || scenario.label;
    switch (scenarioName) {
      case 'Conservative':
        return {
          color: 'blue',
          bgColor: useColorModeValue('blue.50', 'blue.900'),
          borderColor: useColorModeValue('blue.200', 'blue.700'),
          icon: FiShield,
          risk: 'Low',
          description: 'Safe investments with steady return'
        };
      case 'Moderate':
        return {
          color: 'green',
          bgColor: useColorModeValue('green.50', 'green.900'),
          borderColor: useColorModeValue('green.200', 'green.700'),
          icon: FiBarChart2,
          risk: 'Medium',
          description: 'Balance between safety and growth'
        };
      case 'Aggressive':
        return {
          color: 'orange',
          bgColor: useColorModeValue('orange.50', 'orange.900'),
          borderColor: useColorModeValue('orange.200', 'orange.700'),
          icon: FiTrendingUp,
          risk: 'High',
          description: 'Higher return potential with more volatility'
        };
      case 'High Risk':
        return {
          color: 'red',
          bgColor: useColorModeValue('red.50', 'red.900'),
          borderColor: useColorModeValue('red.200', 'red.700'),
          icon: FiTrendingUp,
          risk: 'Very High',
          description: 'Maximum potential with high volatility'
        };
      default:
        return {
          color: 'gray',
          bgColor: useColorModeValue('gray.50', 'gray.900'),
          borderColor: useColorModeValue('gray.200', 'gray.700'),
          icon: FiDollarSign,
          risk: 'Custom',
          description: 'Custom scenario'
        };
    }
  };

  const getBestScenario = () => {
    if (normalizedScenarios.length === 0) return null;
    return normalizedScenarios.reduce((best, current) => 
      (current.finalValue > best.finalValue) ? current : best
    , normalizedScenarios[0]);
  };

  const bestScenario = getBestScenario();

  if (normalizedScenarios.length === 0) {
    return (
      <Box p={8} textAlign="center">
        <Text color={mutedColor}>No scenarios available for analysis</Text>
      </Box>
    );
  }

  return (
    <VStack spacing={6} align="stretch">
      {/* Header */}
      <Box>
        <HStack justify="space-between" align="center" mb={2}>
          <Text fontSize="xl" fontWeight="bold" color={textColor}>
            Investment Scenario Analysis
          </Text>
          <Tooltip label="Compare different investment strategies">
            <Icon as={FiInfo} color={mutedColor} cursor="help" />
          </Tooltip>
        </HStack>
        <Text color={mutedColor} fontSize="sm">
          Compare different strategies to optimize your investments
        </Text>
      </Box>

      {/* Summary Cards */}
      {bestScenario && (
        <SimpleGrid columns={{ base: 1, md: 3 }} spacing={4} mb={4}>
          <Stat
            p={4}
            bg={useColorModeValue('green.50', 'green.900')}
            borderRadius="lg"
            border="1px solid"
            borderColor={useColorModeValue('green.200', 'green.700')}
          >
            <StatLabel fontSize="xs" color="green.600">BEST SCENARIO</StatLabel>
            <StatNumber fontSize="lg" color="green.700">{bestScenario.name}</StatNumber>
            <StatHelpText fontSize="xs">{formatCurrency(bestScenario.finalValue)}</StatHelpText>
          </Stat>

          <Stat
            p={4}
            bg={bgColor}
            borderRadius="lg"
            border="1px solid"
            borderColor={borderColor}
          >
            <StatLabel fontSize="xs" color={mutedColor}>MAX DIFFERENCE</StatLabel>
            <StatNumber fontSize="lg" color={textColor}>
              {formatCurrency(
                Math.max(...normalizedScenarios.map(s => s.finalValue)) - 
                Math.min(...normalizedScenarios.map(s => s.finalValue))
              )}
            </StatNumber>
            <StatHelpText fontSize="xs">Between scenarios</StatHelpText>
          </Stat>

          <Stat
            p={4}
            bg={bgColor}
            borderRadius="lg"
            border="1px solid"
            borderColor={borderColor}
          >
            <StatLabel fontSize="xs" color={mutedColor}>TIME HORIZON</StatLabel>
            <StatNumber fontSize="lg" color={textColor}>10 years</StatNumber>
            <StatHelpText fontSize="xs">Long-term projection</StatHelpText>
          </Stat>
        </SimpleGrid>
      )}

      {/* Main Table */}
      <Box 
        bg={bgColor} 
        borderRadius="lg" 
        border="1px solid" 
        borderColor={borderColor}
        overflow="hidden"
      >
        <Table variant="simple" size="md">
          <Thead bg={useColorModeValue('gray.50', 'gray.900')}>
            <Tr>
              <Th color={textColor} fontSize="xs" fontWeight="600">STRATEGY</Th>
              <Th color={textColor} fontSize="xs" fontWeight="600">RISK</Th>
              <Th color={textColor} fontSize="xs" fontWeight="600" isNumeric>SAVINGS RATE</Th>
              <Th color={textColor} fontSize="xs" fontWeight="600" isNumeric>EXPECTED RETURN</Th>
              <Th color={textColor} fontSize="xs" fontWeight="600" isNumeric>MONTHLY AMOUNT</Th>
              <Th color={textColor} fontSize="xs" fontWeight="600" isNumeric>ESTIMATED FINAL VALUE</Th>
              <Th color={textColor} fontSize="xs" fontWeight="600" isNumeric>INTEREST EARNED</Th>
            </Tr>
          </Thead>
          <Tbody>
            {normalizedScenarios.map((scenario, index) => {
              const config = getScenarioConfig(scenario);
              const isBest = bestScenario && scenario.name === bestScenario.name;
              
              return (
                <Tr 
                  key={index}
                  _hover={{ bg: hoverBg }}
                  cursor="pointer"
                  onClick={() => setSelectedScenario(selectedScenario === index ? null : index)}
                  bg={selectedScenario === index ? config.bgColor : 'transparent'}
                  borderLeft={isBest ? "4px solid" : "4px solid transparent"}
                  borderLeftColor={isBest ? "green.400" : "transparent"}
                >
                  <Td>
                    <HStack spacing={3}>
                      <Icon as={config.icon} color={`${config.color}.500`} boxSize={4} />
                      <VStack align="start" spacing={0}>
                        <HStack spacing={2}>
                          <Badge 
                            colorScheme={config.color} 
                            variant="subtle" 
                            fontSize="xs"
                            borderRadius="full"
                          >
                            {scenario.name}
                          </Badge>
                          {isBest && (
                            <Badge colorScheme="green" variant="solid" fontSize="xs" borderRadius="full">
                              BEST
                            </Badge>
                          )}
                        </HStack>
                        <Text fontSize="xs" color={mutedColor} maxW="200px" noOfLines={1}>
                          {config.description}
                        </Text>
                      </VStack>
                    </HStack>
                  </Td>
                  
                  <Td>
                    <Badge 
                      colorScheme={
                        config.risk === 'Low' ? 'green' : 
                        config.risk === 'Medium' ? 'yellow' : 
                        config.risk === 'High' ? 'orange' : 'red'
                      }
                      variant="outline"
                      fontSize="xs"
                    >
                      {config.risk}
                    </Badge>
                  </Td>

                  <Td isNumeric>
                    <HStack justify="flex-end" spacing={1}>
                      <Icon as={FiPercent} boxSize={3} color={mutedColor} />
                      <Text fontWeight="500">{formatPercentage(scenario.savingsRate)}</Text>
                    </HStack>
                  </Td>

                  <Td isNumeric>
                    <HStack justify="flex-end" spacing={1}>
                      <Icon as={FiTrendingUp} boxSize={3} color="green.500" />
                      <Text fontWeight="500" color="green.600">
                        {formatPercentage(scenario.expectedReturn)}
                      </Text>
                    </HStack>
                  </Td>

                  <Td isNumeric>
                    <HStack justify="flex-end" spacing={1}>
                      <Icon as={FiDollarSign} boxSize={3} color={mutedColor} />
                      <Text fontWeight="500">{formatCurrency(scenario.monthlyAmount)}</Text>
                    </HStack>
                  </Td>

                  <Td isNumeric>
                    <VStack align="end" spacing={1}>
                      <Text fontWeight="bold" color="purple.600" fontSize="md">
                        {formatCurrency(scenario.finalValue)}
                      </Text>
                      <Progress 
                        value={bestScenario ? (scenario.finalValue / bestScenario.finalValue) * 100 : 0}
                        size="xs" 
                        colorScheme={config.color}
                        w="60px"
                        borderRadius="full"
                      />
                    </VStack>
                  </Td>

                  <Td isNumeric>
                    <VStack align="end" spacing={0}>
                      <Text fontWeight="bold" color="green.600">
                        {formatCurrency(scenario.totalInterest)}
                      </Text>
                      <Text fontSize="xs" color={mutedColor}>
                        {scenario.totalContributed > 0 
                          ? `${((scenario.totalInterest / scenario.totalContributed) * 100).toFixed(1)}% ROI`
                          : 'N/A'
                        }
                      </Text>
                    </VStack>
                  </Td>
                </Tr>
              );
            })}
          </Tbody>
        </Table>
      </Box>

      {/* Detailed View */}
      {selectedScenario !== null && normalizedScenarios[selectedScenario] && (
        <Box 
          p={6} 
          bg={getScenarioConfig(normalizedScenarios[selectedScenario]).bgColor}
          borderRadius="lg" 
          border="1px solid" 
          borderColor={getScenarioConfig(normalizedScenarios[selectedScenario]).borderColor}
        >
          <VStack spacing={4} align="stretch">
            <HStack justify="space-between">
              <Text fontSize="lg" fontWeight="bold">
                Details: {normalizedScenarios[selectedScenario].name}
              </Text>
              <Button size="sm" variant="ghost" onClick={() => setSelectedScenario(null)}>
                Close
              </Button>
            </HStack>
            
            <SimpleGrid columns={{ base: 2, md: 4 }} spacing={4}>
              <Stat size="sm">
                <StatLabel fontSize="xs">Total Investment</StatLabel>
                <StatNumber fontSize="md">
                  {formatCurrency(normalizedScenarios[selectedScenario].totalContributed)}
                </StatNumber>
              </Stat>
              <Stat size="sm">
                <StatLabel fontSize="xs">Multiplier</StatLabel>
                <StatNumber fontSize="md">
                  {normalizedScenarios[selectedScenario].totalContributed > 0 
                    ? (normalizedScenarios[selectedScenario].finalValue / normalizedScenarios[selectedScenario].totalContributed).toFixed(2)
                    : '0.00'
                  }x
                </StatNumber>
              </Stat>
              <Stat size="sm">
                <StatLabel fontSize="xs">Annual Return</StatLabel>
                <StatNumber fontSize="md">
                  {formatPercentage(normalizedScenarios[selectedScenario].expectedReturn)}
                </StatNumber>
              </Stat>
              <Stat size="sm">
                <StatLabel fontSize="xs">Time to Double</StatLabel>
                <StatNumber fontSize="md">
                  {normalizedScenarios[selectedScenario].expectedReturn > 0 
                    ? (72 / normalizedScenarios[selectedScenario].expectedReturn).toFixed(1)
                    : '∞'
                  } years
                </StatNumber>
              </Stat>
            </SimpleGrid>

            <Divider />

            <SimpleGrid columns={{ base: 1, md: 2 }} spacing={4}>
              <Box>
                <Text fontSize="sm" fontWeight="600" mb={2}>Investment Summary</Text>
                <VStack align="start" spacing={1}>
                  <Text fontSize="sm">
                    <Text as="span" fontWeight="500">Savings Rate:</Text> {formatPercentage(normalizedScenarios[selectedScenario].savingsRate)}
                  </Text>
                  <Text fontSize="sm">
                    <Text as="span" fontWeight="500">Monthly Amount:</Text> {formatCurrency(normalizedScenarios[selectedScenario].monthlyAmount)}
                  </Text>
                  <Text fontSize="sm">
                    <Text as="span" fontWeight="500">Period:</Text> 10 years (120 months)
                  </Text>
                </VStack>
              </Box>
              <Box>
                <Text fontSize="sm" fontWeight="600" mb={2}>Final Projection</Text>
                <VStack align="start" spacing={1}>
                  <Text fontSize="sm">
                    <Text as="span" fontWeight="500">Estimated Final Value:</Text> {formatCurrency(normalizedScenarios[selectedScenario].finalValue)}
                  </Text>
                  <Text fontSize="sm">
                    <Text as="span" fontWeight="500">Total Invested:</Text> {formatCurrency(normalizedScenarios[selectedScenario].totalContributed)}
                  </Text>
                  <Text fontSize="sm">
                    <Text as="span" fontWeight="500">Interest Earned:</Text> {formatCurrency(normalizedScenarios[selectedScenario].totalInterest)}
                  </Text>
                </VStack>
              </Box>
            </SimpleGrid>
          </VStack>
        </Box>
      )}

      {/* Disclaimer */}
      <Alert status="info" variant="left-accent" borderRadius="lg" bg={useColorModeValue('blue.50', 'blue.900')}>
        <AlertIcon color="blue.500" />
        <Box>
          <Text fontSize="sm" fontWeight="600" mb={1} color="blue.700">
            Important Notice
          </Text>
          <Text fontSize="sm" color="blue.600">
            These projections are illustrative and based on hypothetical scenarios. Past performance does not guarantee future results. 
            Always consult a qualified financial advisor before making investment decisions.
          </Text>
        </Box>
      </Alert>
    </VStack>
  );
}
