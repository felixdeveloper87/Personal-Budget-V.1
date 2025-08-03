import React from 'react';
import { Box, Text } from '@chakra-ui/react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function ExpenseDailyChart({ dailyData, chartReady }) {
  return (
    <Box h="400px" minW={0}>
      <Text fontSize="lg" fontWeight="bold" mb={4}>
        Daily Expenses - Last 30 Days
      </Text>
      {chartReady && (
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={dailyData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip
              formatter={(value) => [
                `$${Number(value).toLocaleString('en-US', { minimumFractionDigits: 2 })}`,
                'Expense'
              ]}
            />
            <Bar dataKey="amount" fill="#EF4444" />
          </BarChart>
        </ResponsiveContainer>
      )}
    </Box>
  );
}