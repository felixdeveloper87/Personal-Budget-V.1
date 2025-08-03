import React from 'react';
import {
  Box, VStack, HStack, Text, Stat, StatLabel, StatNumber, StatHelpText,
  useColorModeValue, Skeleton
} from '@chakra-ui/react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, Legend,
  ResponsiveContainer
} from 'recharts';
import { formatCurrency } from '../../utils/formatters';

export default function GrowthChart({
  growthProjection = [],
  chartReady,
  totalContributed = 0,
  totalInterest = 0,
  finalValue = 0
}) {
  const bgColor = useColorModeValue('white', 'gray.700');
  const borderColor = useColorModeValue('gray.200', 'gray.600');

  if (!chartReady) {
    return <Skeleton height="400px" borderRadius="md" />;
  }

  return (
    <VStack spacing={6} align="stretch">
      <Text fontSize="lg" fontWeight="bold">Compound Growth Over Time</Text>

      <Box h="400px" minW={0} bg={bgColor} p={4} borderRadius="md" border="1px" borderColor={borderColor}>
        {chartReady && (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={growthProjection.filter((_, i) => i % 6 === 0)}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis tickFormatter={(value) => `$${(value / 1000).toFixed(0)}K`} />
              <RechartsTooltip
                formatter={(value, name) => [
                  `$${value.toLocaleString()}`,
                  name === 'compoundValue'
                    ? 'Total Value'
                    : name === 'totalContributed'
                    ? 'Contributed'
                    : 'Interest Earned'
                ]}
                labelFormatter={(label) => `Month ${label}`}
                contentStyle={{
                  backgroundColor: bgColor,
                  border: `1px solid ${borderColor}`,
                  borderRadius: '8px'
                }}
              />
              <Area
                type="monotone"
                dataKey="totalContributed"
                stackId="1"
                stroke="#3B82F6"
                fill="#3B82F6"
                fillOpacity={0.6}
                name="Contributed"
              />
              <Area
                type="monotone"
                dataKey="interestEarned"
                stackId="1"
                stroke="#10B981"
                fill="#10B981"
                fillOpacity={0.8}
                name="Interest Earned"
              />
            </AreaChart>
          </ResponsiveContainer>
        )}
      </Box>

      {/* Summary Stats */}
      <HStack spacing={8} justify="center" wrap="wrap">
        <Stat textAlign="center" minW="150px">
          <StatLabel>Total Contributed</StatLabel>
          <StatNumber color="blue.500">{formatCurrency(totalContributed)}</StatNumber>
          <StatHelpText>Your investments</StatHelpText>
        </Stat>
        <Stat textAlign="center" minW="150px">
          <StatLabel>Interest Earned</StatLabel>
          <StatNumber color="green.500">{formatCurrency(totalInterest)}</StatNumber>
          <StatHelpText>Compound growth</StatHelpText>
        </Stat>
        <Stat textAlign="center" minW="150px">
          <StatLabel>Final Value</StatLabel>
          <StatNumber color="purple.500">{formatCurrency(finalValue)}</StatNumber>
          <StatHelpText>Total portfolio</StatHelpText>
        </Stat>
      </HStack>
    </VStack>
  );
}