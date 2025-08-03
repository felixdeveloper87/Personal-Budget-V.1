import React from 'react';
import {
  Box,
  Text,
  Grid,
  VStack,
  HStack,
  Flex,
  Badge,
  Progress,
  useColorModeValue
} from '@chakra-ui/react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';

export default function IncomeCategoryBreakdown({ categoryData, chartReady }) {
  const borderColor = useColorModeValue('gray.200', 'gray.600');
  const categoryBgColor = useColorModeValue('white', 'gray.700');

  return (
    <Grid templateColumns={{ base: "1fr", lg: "1fr 1fr" }} gap={8}>
      <Box minW={0}>
        <Text fontSize="lg" fontWeight="bold" mb={4}>
          Distribution by Category
        </Text>
        <Box h="300px" minW={0}>
          {chartReady && (
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percentage }) => `${name} (${percentage.toFixed(1)}%)`}
                  outerRadius={80}
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value) => [
                    `$${Number(value).toLocaleString('en-US', { minimumFractionDigits: 2 })}`,
                    'Total'
                  ]}
                />
              </PieChart>
            </ResponsiveContainer>
          )}
        </Box>
      </Box>

      <VStack align="stretch" spacing={4} minW={0}>
        <Text fontSize="lg" fontWeight="bold">
          Category Details
        </Text>
        {categoryData.map((category, index) => (
          <Box
            key={index}
            p={4}
            borderRadius="lg"
            border="1px solid"
            borderColor={borderColor}
            bg={categoryBgColor}
            minW={0}
          >
            <Flex justify="space-between" align="center" mb={2}>
              <HStack>
                <Box w={4} h={4} bg={category.color} borderRadius="full" />
                <Text fontWeight="medium">{category.name}</Text>
              </HStack>
              <Badge colorScheme="green">
                {category.count} incomes
              </Badge>
            </Flex>
            <Text fontSize="lg" fontWeight="bold" color="green.600">
              ${category.value.toLocaleString('en-US', { minimumFractionDigits: 2 })}
            </Text>
            <Progress
              value={category.percentage}
              colorScheme="green"
              size="sm"
              mt={2}
            />
          </Box>
        ))}
      </VStack>
    </Grid>
  );
}