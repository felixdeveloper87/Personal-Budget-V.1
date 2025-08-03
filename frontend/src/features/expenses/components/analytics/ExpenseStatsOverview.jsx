import React from 'react';
import {
  HStack, Box, Text, Select, Grid, Stat, StatLabel, StatNumber,
  StatHelpText, StatArrow, Icon, useColorModeValue
} from '@chakra-ui/react';
import { FiDollarSign, FiTarget, FiTrendingDown, FiCalendar } from 'react-icons/fi';

export default function ExpenseStatsOverview({ selectedPeriod, setSelectedPeriod, stats }) {
  return (
    <>
      {/* Controls */}
      <HStack spacing={4} wrap="wrap">
        <Box>
          <Text fontSize="sm" mb={1} fontWeight="medium">Period:</Text>
          <Select value={selectedPeriod} onChange={(e) => setSelectedPeriod(e.target.value)} w="200px">
            <option value="1month">Last month</option>
            <option value="3months">Last 3 months</option>
            <option value="6months">Last 6 months</option>
            <option value="1year">Last year</option>
          </Select>
        </Box>
      </HStack>

      {/* Stats */}
      <Grid templateColumns={{ base: "1fr", md: "repeat(4, 1fr)" }} gap={6}>
        <Stat
          p={4}
          bg="red.50"
          borderRadius="xl"
          border="1px solid"
          borderColor="red.200"
        >
          <StatLabel color="red.600">
            <HStack>
              <Icon as={FiDollarSign} />
              <Text>Total Expenses</Text>
            </HStack>
          </StatLabel>
          <StatNumber color="red.700">
            ${stats.total.toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </StatNumber>
          <StatHelpText>
            <StatArrow type={stats.growth >= 0 ? 'increase' : 'decrease'} />
            {Math.abs(stats.growth).toFixed(1)}% vs previous period
          </StatHelpText>
        </Stat>

        <Stat
          p={4}
          bg="blue.50"
          borderRadius="xl"
          border="1px solid"
          borderColor="blue.200"
        >
          <StatLabel color="blue.600">
            <HStack>
              <Icon as={FiTarget} />
              <Text>Recorded Expenses</Text>
            </HStack>
          </StatLabel>
          <StatNumber color="blue.700">{stats.count}</StatNumber>
          <StatHelpText>transactions in period</StatHelpText>
        </Stat>

        <Stat
          p={4}
          bg="purple.50"
          borderRadius="xl"
          border="1px solid"
          borderColor="purple.200"
        >
          <StatLabel color="purple.600">
            <HStack>
              <Icon as={FiTrendingDown} />
              <Text>Average per Expense</Text>
            </HStack>
          </StatLabel>
          <StatNumber color="purple.700">
            ${stats.average.toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </StatNumber>
          <StatHelpText>average value</StatHelpText>
        </Stat>

        <Stat
          p={4}
          bg="orange.50"
          borderRadius="xl"
          border="1px solid"
          borderColor="orange.200"
        >
          <StatLabel color="orange.600">
            <HStack>
              <Icon as={FiCalendar} />
              <Text>Monthly Frequency</Text>
            </HStack>
          </StatLabel>
          <StatNumber color="orange.700">
            {((stats.count || 0) / (selectedPeriod === '1year' ? 12 : 6)).toFixed(1)}
          </StatNumber>
          <StatHelpText>expenses/month</StatHelpText>
        </Stat>
      </Grid>
    </>
  );
}