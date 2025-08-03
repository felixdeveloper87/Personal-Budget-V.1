import { 
  Box, 
  HStack, 
  Stat, 
  StatLabel, 
  StatNumber, 
  StatHelpText, 
  Text, 
  VStack, 
  Icon, 
  useColorModeValue, 
  Badge, 
  Progress 
} from '@chakra-ui/react';
import { keyframes } from '@emotion/react';
import { FiDollarSign, FiTrendingUp, FiTrendingDown, FiCreditCard } from 'react-icons/fi';
import { useEffect, useState } from 'react';

// Animação de entrada
const slideIn = keyframes`
  from { opacity: 0; transform: translateX(-20px); }
  to { opacity: 1; transform: translateX(0); }
`;

// Animação de pulso para o saldo
const glow = keyframes`
  0% { box-shadow: 0 0 5px rgba(59, 130, 246, 0.3); }
  50% { box-shadow: 0 0 20px rgba(59, 130, 246, 0.6); }
  100% { box-shadow: 0 0 5px rgba(59, 130, 246, 0.3); }
`;

export default function TransactionOverviewCard({ accountName, balance }) {
  const [displayBalance, setDisplayBalance] = useState(0);
  const balanceNum = parseFloat(balance) || 0;
  
  // Contador animado para o saldo
  useEffect(() => {
    const duration = 1500; // 1.5 segundos
    const steps = 60;
    const increment = balanceNum / steps;
    let current = 0;
    
    const timer = setInterval(() => {
      current += increment;
      if (Math.abs(current) >= Math.abs(balanceNum)) {
        setDisplayBalance(balanceNum);
        clearInterval(timer);
      } else {
        setDisplayBalance(current);
      }
    }, duration / steps);
    
    return () => clearInterval(timer);
  }, [balanceNum]);

  const bgGradient = useColorModeValue(
    "linear(135deg, blue.50 0%, teal.50 50%, purple.50 100%)",
    "linear(135deg, blue.900 0%, teal.900 50%, purple.900 100%)"
  );

  const borderColor = useColorModeValue("blue.200", "blue.600");
  const balanceColor = balanceNum >= 0 ? "green.500" : "red.500";
  const isPositive = balanceNum >= 0;

  // Calcular "saúde financeira" baseada no saldo
  const healthPercentage = Math.min(Math.max((balanceNum / 5000) * 100, 0), 100);
  const healthColor = healthPercentage > 70 ? "green" : healthPercentage > 30 ? "yellow" : "red";

  return (
    <Box
      p={8}
      borderRadius="2xl"
      bgGradient={bgGradient}
      border="2px solid"
      borderColor={borderColor}
      boxShadow="0 20px 40px rgba(0,0,0,0.1)"
      position="relative"
      overflow="hidden"
      animation={`${slideIn} 0.8s ease-out`}
      _before={{
        content: '""',
        position: "absolute",
        top: 0, left: 0, right: 0, bottom: 0,
        bgGradient: "linear(45deg, rgba(255,255,255,0.1) 0%, transparent 50%)",
        pointerEvents: "none"
      }}
    >
      <VStack spacing={6} align="stretch">
        {/* Header com ícone da conta */}
        <HStack justify="space-between" align="center">
          <VStack align="start" spacing={2}>
            <HStack>
              <Icon as={FiCreditCard} boxSize={5} color="blue.500" />
              <Text fontSize="sm" color="gray.600" fontWeight="medium">
                Selected Account
              </Text>
            </HStack>
            <Text fontSize="2xl" fontWeight="black" color="blue.700">
              {accountName}
            </Text>
          </VStack>

          <Badge 
            colorScheme={isPositive ? "green" : "red"}
            variant="subtle"
            borderRadius="full"
            px={4}
            py={2}
            fontSize="sm"
            fontWeight="bold"
          >
            {isPositive ? "HEALTHY" : "DEFICIT"}
          </Badge>
        </HStack>

        {/* Saldo principal com animação */}
        <Box
          p={6}
          borderRadius="xl"
          bg="rgba(255,255,255,0.3)"
          backdropFilter="blur(15px)"
          border="1px solid rgba(255,255,255,0.2)"
          textAlign="center"
          animation={isPositive ? `${glow} 3s infinite` : undefined}
        >
          <Stat>
            <StatLabel color="gray.600" fontSize="md" fontWeight="bold">
              Current Balance
            </StatLabel>
            <StatNumber
              fontSize="4xl"
              fontWeight="black"
              color={balanceColor}
              display="flex"
              alignItems="center"
              justifyContent="center"
              gap={3}
            >
              <Icon as={FiDollarSign} boxSize={8} />
              £{Math.abs(displayBalance).toFixed(2)}
            </StatNumber>
            <StatHelpText display="flex" alignItems="center" justifyContent="center" gap={2}>
              <Icon 
                as={isPositive ? FiTrendingUp : FiTrendingDown} 
                color={balanceColor}
                boxSize={4}
              />
              <Text color="gray.500" fontWeight="medium">
                Updated now
              </Text>
            </StatHelpText>
          </Stat>
        </Box>

        {/* Indicador de saúde financeira */}
        <VStack spacing={3}>
          <HStack justify="space-between" w="full">
            <Text fontSize="sm" fontWeight="bold" color="gray.600">
              Financial Health
            </Text>
            <Text fontSize="sm" fontWeight="bold" color={`${healthColor}.500`}>
              {healthPercentage.toFixed(0)}%
            </Text>
          </HStack>
          <Progress 
            value={healthPercentage} 
            colorScheme={healthColor}
            size="lg"
            borderRadius="full"
            bg="rgba(255,255,255,0.3)"
            w="full"
          />
          <Text fontSize="xs" color="gray.500" textAlign="center">
            Based on your current balance and spending patterns
          </Text>
        </VStack>
      </VStack>
    </Box>
  );
}
