import React, { useState } from 'react';
import { Box } from '@chakra-ui/react';
import { useAuth } from '../../context/AuthContext';
import Header from '../Header';
import DashboardWelcome from './DashboardWelcome';
import DashboardAccounts from './DashboardAccounts';
import DashboardTransactions from './DashboardTransactions';
import DashboardFooter from './DashboardFooter';

export default function Dashboard() {
  const { user } = useAuth();
  const [selectedAccount, setSelectedAccount] = useState(null);

  // Função para atualizar a conta selecionada
  const handleAccountUpdate = (updatedAccount) => {
    setSelectedAccount(updatedAccount);
  };

  return (
    <>
      <Header />
      <Box position="relative" minH="100vh" bgGradient="linear(to-r, blue.800, blue.900, purple.800)">
        <Box
          position="relative"
          zIndex={1}
          px={6}
          py={8}
          maxW="6xl"
          mx="auto"
        >
          <DashboardWelcome user={user} />
          <DashboardAccounts
            selectedAccount={selectedAccount}
            setSelectedAccount={setSelectedAccount}
          />
          <DashboardTransactions 
            selectedAccount={selectedAccount} 
            onAccountUpdate={handleAccountUpdate}
          />
          <DashboardFooter />
        </Box>
      </Box>
    </>
  );
}
