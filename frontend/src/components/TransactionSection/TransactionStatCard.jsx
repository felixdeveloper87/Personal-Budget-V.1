import { Box, HStack, Text, Icon, Badge } from '@chakra-ui/react';


export default function TransactionStatCard({ type, icon, total, count }) {
  const colors = {
    income: { bg: "linear(to-br, green.50, green.50)", border: "green.100", color: "green" },
    expense: { bg: "linear(to-br, red.50, pink.50)", border: "red.100", color: "red" }
  };

  const { bg, border, color } = colors[type];

  return (
    <Box
      p={5}
      borderRadius="lg"
      bgGradient={bg}
      border="1px solid"
      borderColor={border}
      boxShadow="sm"
      minW="260px"
    >
      <HStack justify="space-between" mb={3}>
        <Text fontSize="lg" fontWeight="bold" color={`${color}.700`}>
          {type === 'income' ? 'Income Overview' : 'Expense Overview'}
        </Text>
        <Icon as={icon} color={`${color}.600`} boxSize={5} />
      </HStack>

      <Text fontSize="2xl" fontWeight="bold" color={`${color}.600`} mb={2}>
        £{Number(total).toFixed(2)}
      </Text>

      <Badge colorScheme={color} variant="subtle">
        {count} transaction{count !== 1 ? 's' : ''}
      </Badge>
    </Box>
  );
}
