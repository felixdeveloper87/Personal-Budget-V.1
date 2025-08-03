import React from 'react';
import { Box, Text } from '@chakra-ui/react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function IncomeDailyChart({ dailyData, chartReady }) {
  return (
    <Box h="400px" minW={0}>
      <Text fontSize="lg" fontWeight="bold" mb={4}>
        Daily Income - Last 30 Days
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
                'Income'
              ]}
            />
            <Bar dataKey="amount" fill="#10B981" />
          </BarChart>
        </ResponsiveContainer>
      )}
    </Box>
  );
}