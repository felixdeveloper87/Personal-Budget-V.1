import React from 'react';
import { Box, Text } from '@chakra-ui/react';
import {
  AreaChart, Area, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';

export default function IncomeTimelineChart({ timelineData, chartReady }) {
  return (
    <Box h="400px" minW={0}>
      <Text fontSize="lg" fontWeight="bold" mb={4}>
        Income Evolution Over Time
      </Text>
      {chartReady && (
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={timelineData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip
              formatter={(value, name) => [
                `$${Number(value).toLocaleString('en-US', { minimumFractionDigits: 2 })}`,
                name === 'total' ? 'Total' : 'Average'
              ]}
            />
            <Legend />
            <Area
              type="monotone"
              dataKey="total"
              stroke="#10B981"
              fill="#10B981"
              fillOpacity={0.3}
              name="Total"
            />
            <Line
              type="monotone"
              dataKey="average"
              stroke="#3B82F6"
              strokeWidth={2}
              name="Average"
            />
          </AreaChart>
        </ResponsiveContainer>
      )}
    </Box>
  );
}