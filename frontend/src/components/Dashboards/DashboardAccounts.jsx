import { Box, Heading } from '@chakra-ui/react';
import AccountSection from '../AccountSection';

export default function DashboardAccounts({ selectedAccount, setSelectedAccount }) {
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
      mb={8}
      _before={{
        content: '""',
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        height: "4px",
        bgGradient: "linear(to-r, purple.400, pink.500)"
      }}
    >
      <Heading size="lg" mb={6} color="gray.800" fontWeight="bold">
        Bank Accounts
      </Heading>
      <AccountSection
        selectedAccount={selectedAccount}
        setSelectedAccount={setSelectedAccount}
      />
    </Box>
  );
}
