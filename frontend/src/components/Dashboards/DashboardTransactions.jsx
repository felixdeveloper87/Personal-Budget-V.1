import { Box } from '@chakra-ui/react';
import TransactionSection from '../TransactionSection/TransactionSection';

export default function DashboardTransactions({ selectedAccount, onAccountUpdate }) {
  return (
    <Box
      bg="white"
      p={8}
      borderRadius="xl"
      boxShadow="0 8px 32px rgba(0, 0, 0, 0.08)"
      border="1px solid"
      borderColor="gray.100"
      position="relative"
      overflow="hidden"
      _before={{
        content: '""',
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        height: "4px",
        bgGradient: "linear(to-r, orange.400, red.500)"
      }}
    >
      <TransactionSection 
        selectedAccount={selectedAccount} 
        onAccountUpdate={onAccountUpdate}
      />
    </Box>
  );
}
