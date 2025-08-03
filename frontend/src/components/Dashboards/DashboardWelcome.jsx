import {
  Box, Flex, Heading, Text, Icon, HStack, VStack, useColorModeValue, useDisclosure
} from '@chakra-ui/react';
import { keyframes } from '@emotion/react';
import { FaUserCircle } from 'react-icons/fa';
import { FiDollarSign, FiPieChart, FiTrendingUp, FiStar, FiTarget, FiShield } from 'react-icons/fi';
import IncomeAnalyticsModal from '../../features/income/modals/IncomeAnalyticsModal';
import ExpenseAnalyticsModal from '../../features/expenses/modals/ExpenseAnalyticsModal';
import SavingsGoalsModal from '../../features/savings/modals/SavingsGoalsModal';
import SavingsAnalyticsModal from '../../features/savings/modals/SavingsAnalyticsModal';
import { IncomeService, ExpenseService } from '../../services/api';
import { useState, useEffect, useCallback, useMemo } from 'react';
import { useToast } from '@chakra-ui/react';
import { useAuth } from '../../context/AuthContext';

// Animações
const fadeInUp = keyframes`
  from { opacity: 0; transform: translateY(30px); }
  to { opacity: 1; transform: translateY(0); }
`;

const float = keyframes`
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-10px); }
`;

const shimmer = keyframes`
  0% { background-position: -200px 0; }
  100% { background-position: calc(200px + 100%) 0; }
`;

const pulse = keyframes`
  0% { transform: scale(1); }
  50% { transform: scale(1.05); }
  100% { transform: scale(1); }
`;

export default function DashboardWelcome() {
  const { user } = useAuth();
  const { 
    isOpen: isIncomeOpen, 
    onOpen: onOpenIncome, 
    onClose: onCloseIncome 
  } = useDisclosure();
  
  const { 
    isOpen: isExpenseOpen, 
    onOpen: onOpenExpense, 
    onClose: onCloseExpense 
  } = useDisclosure();

  const { 
    isOpen: isGoalsOpen, 
    onOpen: onOpenGoals, 
    onClose: onCloseGoals 
  } = useDisclosure();

  const { 
    isOpen: isSavingsOpen, 
    onOpen: onOpenSavings, 
    onClose: onCloseSavings 
  } = useDisclosure();

  const [allIncomes, setAllIncomes] = useState([]);
  const [allExpenses, setAllExpenses] = useState([]);
  const [refreshKey, setRefreshKey] = useState(0);
  const toast = useToast();

  // Função para atualizar os dados
  const refreshData = useCallback(async () => {
    try {
      const [incomes, expenses] = await Promise.all([
        IncomeService.getAllIncomes(),
        ExpenseService.getAllExpenses()
      ]);
      setAllIncomes(incomes);
      setAllExpenses(expenses);
    } catch (error) {
      console.error('Erro ao buscar dados:', error);
    }
  }, []);

  // Carregar dados iniciais
  useEffect(() => {
    refreshData();
  }, [refreshData, refreshKey]);

  // Função para força refresh (será chamada quando dados mudarem)
  const forceRefresh = useCallback(() => {
    setRefreshKey(prev => prev + 1);
  }, []);

  // Adicionar listener para mudanças nos dados (usando localStorage como trigger)
  useEffect(() => {
    const handleStorageChange = (e) => {
      if (e.key === 'dataUpdated') {
        refreshData();
      }
    };

    window.addEventListener('storage', handleStorageChange);
    
    // Também escutar eventos customizados na mesma aba
    const handleCustomEvent = () => {
      refreshData();
    };
    
    window.addEventListener('dataUpdated', handleCustomEvent);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('dataUpdated', handleCustomEvent);
    };
  }, [refreshData]);

  // Calculate financial metrics for savings modal
  const financialMetrics = useMemo(() => {
    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();
    
    const monthlyIncomes = allIncomes.filter(income => {
      const incomeDate = new Date(income.date);
      return incomeDate.getMonth() === currentMonth && incomeDate.getFullYear() === currentYear;
    });
    
    const monthlyExpenses = allExpenses.filter(expense => {
      const expenseDate = new Date(expense.date);
      return expenseDate.getMonth() === currentMonth && expenseDate.getFullYear() === currentYear;
    });
  
    const monthlyIncome = monthlyIncomes.reduce((sum, income) => sum + parseFloat(income.amount), 0);
    const monthlyExpenseTotal = monthlyExpenses.reduce((sum, expense) => sum + parseFloat(expense.amount), 0);
    const currentBalance = monthlyIncome - monthlyExpenseTotal;
  
    return {
      monthlyIncome,
      monthlyExpenses: monthlyExpenseTotal,
      currentBalance: Math.max(0, currentBalance)
    };
  }, [allIncomes, allExpenses]);

  const features = [
    { 
      icon: FiDollarSign, 
      label: 'Track Income', 
      color: 'green.400', 
      description: 'Monitor all income sources',
      onClick: () => {
        console.log('Track Income clicked');
        refreshData();
        onOpenIncome();
      },
      isClickable: true
    },
    { 
      icon: FiPieChart, 
      label: 'Analyze Expenses', 
      color: 'blue.400', 
      description: 'Detailed spending insights',
      onClick: () => {
        console.log('Analyze Expenses clicked');
        refreshData();
        onOpenExpense();
      },
      isClickable: true
    },
    { 
      icon: FiTarget, 
      label: 'Set Goals', 
      color: 'orange.400', 
      description: 'Plan your financial future',
      onClick: () => {
        console.log('Set Goals clicked');
        refreshData();
        onOpenGoals();
      },
      isClickable: true
    },
    { 
      icon: FiTrendingUp, 
      label: 'Grow Savings', 
      color: 'purple.400', 
      description: 'Analyze growth potential',
      onClick: () => {
        console.log('Grow Savings clicked');
        refreshData();
        onOpenSavings();
      },
      isClickable: true
    },
    { icon: FiShield, label: 'Secure Data', color: 'teal.400', description: 'Bank-level security' },
    { icon: FiStar, label: 'Premium Features', color: 'yellow.400', description: 'Advanced analytics' }
  ];

  return (
    <>
      <Box
        px={8} py={10}
        bgGradient={useColorModeValue(
          "linear(to-b, white, gray.50)",
          "linear(to-b, gray.800, gray.900)"
        )}
        borderRadius="3xl"
        boxShadow="0 25px 50px rgba(0,0,0,0.1)"
        border="1px solid"
        borderColor={useColorModeValue("gray.200", "gray.700")}
        mb={8}
        position="relative"
        overflow="hidden"
        animation={`${fadeInUp} 1s ease-out`}
      >
        {/* Background decorativo */}
        <Box
          position="absolute"
          top="-50%"
          right="-20%"
          width="40%"
          height="200%"
          bgGradient="linear(45deg, rgba(59, 130, 246, 0.1), rgba(16, 185, 129, 0.1))"
          borderRadius="full"
          animation={`${float} 6s ease-in-out infinite`}
        />

        <Box
          p={8}
          borderRadius="2xl"
          bgGradient="linear(135deg, teal.500 0%, blue.600 50%, purple.600 100%)"
          color="white"
          position="relative"
          overflow="hidden"
          boxShadow="0 20px 40px rgba(0,0,0,0.2)"
          _before={{
            content: '""',
            position: "absolute",
            top: 0, left: 0, right: 0, bottom: 0,
            background: `linear-gradient(
              90deg,
              transparent,
              rgba(255,255,255,0.2),
              transparent
            )`,
            backgroundSize: "200px 100%",
            animation: `${shimmer} 3s infinite`,
            pointerEvents: "none"
          }}
        >
          <Flex justify="space-between" align="center" wrap="wrap" gap={8}>
            <Box maxW={{ base: "full", lg: "50%" }}>
              <Heading 
                as="h1" 
                size="2xl" 
                mb={4} 
                fontWeight="black"
                animation={`${fadeInUp} 1.2s ease-out`}
              >
                Welcome to{' '}
                <Text 
                  as="span" 
                  bgGradient="linear(to-r, yellow.200, yellow.400, orange.300)" 
                  bgClip="text"
                  animation={`${pulse} 2s infinite`}
                >
                  Personal Budget
                </Text>
              </Heading>
              
              <Text 
                fontSize="xl" 
                opacity={0.95} 
                mb={6}
                lineHeight="1.6"
                animation={`${fadeInUp} 1.4s ease-out`}
              >
                Take control of your finances with our comprehensive budgeting platform. 
                Track, analyze, and optimize your spending like never before.
              </Text>
              
              <Flex 
                align="center" 
                gap={4}
                animation={`${fadeInUp} 1.6s ease-out`}
              >
                <Box
                  p={3}
                  borderRadius="full"
                  bg="rgba(255,255,255,0.2)"
                  backdropFilter="blur(10px)"
                  animation={`${pulse} 3s infinite`}
                >
                  <Icon as={FaUserCircle} boxSize={8} color="yellow.300" />
                </Box>
                <VStack align="start" spacing={1}>
                  <Text fontSize="lg" fontWeight="bold">
                    Hello, {user?.username}! 👋
                  </Text>
                  <Text fontSize="xs" opacity={0.8}>
                    Ready to master your finances?
                  </Text>
                </VStack>
              </Flex>
            </Box>

            {/* Grid de features melhorado */}
            <Box maxW={{ base: "full", lg: "45%" }}>
              <VStack spacing={4}>
                <Text 
                  fontSize="lg" 
                  fontWeight="bold" 
                  mb={2}
                  animation={`${fadeInUp} 1.8s ease-out`}
                >
                  🚀 What you can do:
                </Text>
                
                <Box
                  display="grid"
                  gridTemplateColumns={{ base: "repeat(2, 1fr)", md: "repeat(3, 1fr)" }}
                  gap={4}
                  w="full"
                >
                  {features.map(({ icon, label, color, description, onClick, isClickable }, index) => (
                    <VStack
                      key={index}
                      p={4}
                      bg="rgba(255,255,255,0.15)"
                      borderRadius="xl"
                      border="1px solid rgba(255,255,255,0.2)"
                      backdropFilter="blur(15px)"
                      cursor={isClickable ? "pointer" : "default"}
                      spacing={3}
                      transition="all 0.3s cubic-bezier(0.4, 0, 0.2, 1)"
                      animation={`${fadeInUp} ${2 + index * 0.1}s ease-out`}
                      onClick={onClick}
                      _hover={{
                        bg: isClickable ? "rgba(255,255,255,0.3)" : "rgba(255,255,255,0.25)",
                        transform: isClickable ? "translateY(-8px) scale(1.08)" : "translateY(-5px) scale(1.05)",
                        boxShadow: isClickable ? "0 20px 40px rgba(0,0,0,0.3)" : "0 15px 30px rgba(0,0,0,0.2)"
                      }}
                      position="relative"
                      {...(isClickable && {
                        _after: {
                          content: '""',
                          position: "absolute",
                          top: 2,
                          right: 2,
                          width: "8px",
                          height: "8px",
                          bg: label === 'Track Income' ? "green.400" : 
                              label === 'Analyze Expenses' ? "blue.400" : 
                              label === 'Set Goals' ? "orange.400" :
                              label === 'Grow Savings' ? "purple.400" : "blue.400",
                          borderRadius: "full",
                          animation: `${pulse} 2s infinite`,
                          pointerEvents: "none"
                        }
                      })}
                    >
                      <Box
                        p={3}
                        borderRadius="full"
                        bg={`${color.split('.')[0]}.400`}
                        color="white"
                        animation={`${float} ${4 + index}s ease-in-out infinite`}
                      >
                        <Icon as={icon} boxSize={6} />
                      </Box>
                      <VStack spacing={1}>
                        <Text fontWeight="bold" fontSize="sm" textAlign="center">
                          {label}
                          {isClickable && <Text as="span" fontSize="xs"> 📊</Text>}
                        </Text>
                        <Text fontSize="xs" opacity={0.8} textAlign="center">
                          {description}
                        </Text>
                      </VStack>
                    </VStack>
                  ))}
                </Box>
              </VStack>
            </Box>
          </Flex>
        </Box>
      </Box>

      {/* Modals */}
      <IncomeAnalyticsModal 
        isOpen={isIncomeOpen} 
        onClose={onCloseIncome} 
        incomes={allIncomes}
        onRefresh={refreshData}
      />

      <ExpenseAnalyticsModal 
        isOpen={isExpenseOpen} 
        onClose={onCloseExpense} 
        expenses={allExpenses}
        onRefresh={refreshData}
      />

      <SavingsGoalsModal 
        isOpen={isGoalsOpen} 
        onClose={onCloseGoals} 
        currentBalance={financialMetrics.currentBalance}
        monthlyIncome={financialMetrics.monthlyIncome}
        monthlyExpenses={financialMetrics.monthlyExpenses}
      />
      
      <SavingsAnalyticsModal 
        isOpen={isSavingsOpen} 
        onClose={onCloseSavings} 
        currentBalance={financialMetrics.currentBalance}
        monthlyIncome={financialMetrics.monthlyIncome}
        monthlyExpenses={financialMetrics.monthlyExpenses}
      />
    </>
  );
}