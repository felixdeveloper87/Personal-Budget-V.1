import { Box, VStack, Text, Badge, Icon, Button, useColorModeValue } from '@chakra-ui/react';
import { keyframes } from '@emotion/react';
import { FiTrendingUp, FiTrendingDown, FiDollarSign, FiCalendar, FiTag, FiTrash2 } from 'react-icons/fi';
import { formatCurrency } from './helpers';

// Animação de entrada suave
const slideIn = keyframes`
  from { opacity: 0; transform: translateY(20px) scale(0.95); }
  to { opacity: 1; transform: translateY(0) scale(1); }
`;

// Animação de pulso para valores
const pulse = keyframes`
  0% { transform: scale(1); }
  50% { transform: scale(1.05); }
  100% { transform: scale(1); }
`;

export default function TransactionCard({ transaction, type, onDelete }) {
  const bgGradient = useColorModeValue(
    type === 'income' 
      ? "linear(135deg, green.50 0%, green.100 0%, teal.50 100%)"
      : "linear(135deg, red.50 0%, pink.100 50%, orange.50 100%)",
    type === 'income'
      ? "linear(135deg, green.900 0%, green.800 50%, teal.900 100%)"
      : "linear(135deg, red.900 0%, pink.800 50%, orange.900 100%)"
  );

  const borderColor = useColorModeValue(
    type === 'income' ? "green.200" : "red.200",
    type === 'income' ? "green.600" : "red.600"
  );

  const textColor = useColorModeValue(
    type === 'income' ? "green.700" : "red.700",
    type === 'income' ? "green.200" : "red.200"
  );

  const amountColor = useColorModeValue(
    type === 'income' ? "green.600" : "red.600",
    type === 'income' ? "green.300" : "red.300"
  );

  return (
    <Box
      p={5}
      h="240px"
      mt={2}
      w={{ base: "100%", md: "320px" }}
      maxW="100%"
      flexShrink={0}
      borderRadius="2xl"
      bgGradient={bgGradient}
      border="2px solid"
      borderColor={borderColor}
      boxShadow="0 10px 30px rgba(0,0,0,0.1)"
      display="flex"
      flexDir="column"
      justifyContent="space-between"
      position="relative"
      overflow="hidden"
      animation={`${slideIn} 0.6s ease-out`}
      transition="all 0.4s cubic-bezier(0.4, 0, 0.2, 1)"
      _hover={{ 
        transform: "translateY(-1px) scale(1.02)", 
        boxShadow: "0 20px 40px rgba(0,0,0,0.15)",
        borderColor: type === 'income' ? "green.300" : "red.300"
      }}
      _before={{
        content: '""',
        position: "absolute",
        top: 0, left: 0, right: 0, bottom: 0,
        bgGradient: "linear(45deg, rgba(255,255,255,0.1) 0%, transparent 50%)",
        pointerEvents: "none",
        opacity: 0,
        transition: "opacity 0.3s ease"
      }}
      _after={{
        content: '""',
        position: "absolute",
        top: "-2px", left: "-2px", right: "-2px", bottom: "-2px",
        bgGradient: type === 'income' 
          ? "linear(45deg, green.400, green.400, teal.400)"
          : "linear(45deg, red.400, pink.400, orange.400)",
        borderRadius: "2xl",
        zIndex: -1,
        opacity: 0,
        transition: "opacity 0.3s ease"
      }}
      sx={{
        '&:hover::before': { opacity: 1 },
        '&:hover::after': { opacity: 0.3 }
      }}
    >
      {transaction ? (
        <VStack align="start" spacing={4} h="full">
          {/* Header com ícone */}
          <Box display="flex" alignItems="center" justifyContent="space-between" w="full">
            <Icon 
              as={type === 'income' ? FiTrendingUp : FiTrendingDown} 
              boxSize={6} 
              color={textColor}
              animation={`${pulse} 2s infinite`}
            />
            <Badge 
              colorScheme={type === 'income' ? "green" : "red"} 
              variant="subtle" 
              borderRadius="full"
              px={3}
              py={1}
              fontSize="xs"
              fontWeight="bold"
            >
              {type === 'income' ? 'INCOME' : 'EXPENSE'}
            </Badge>
          </Box>

          {/* Título */}
          <Text 
            fontSize="lg" 
            fontWeight="bold" 
            color={textColor}
            noOfLines={2}
            lineHeight="1.2"
          >
            {type === 'income' ? transaction.source : transaction.description}
          </Text>

          {/* Valor com destaque */}
          <Box 
            bg="rgba(255,255,255,0.3)" 
            px={4} 
            py={2} 
            borderRadius="xl"
            backdropFilter="blur(10px)"
            border="1px solid rgba(255,255,255,0.2)"
          >
            <Text 
              fontSize="2xl" 
              fontWeight="black" 
              color={amountColor}
              display="flex"
              alignItems="center"
              gap={2}
            >
              <Icon as={FiDollarSign} boxSize={5} />
              {formatCurrency(transaction.amount)}
            </Text>
          </Box>

          {/* Detalhes */}
          <VStack align="stretch" spacing={2} flex={1}>
            <Box display="flex" alignItems="center" gap={2}>
              <Icon as={FiCalendar} boxSize={4} color="gray.500" />
              <Text fontSize="sm" color="gray.600" fontWeight="medium">
                {transaction.date}
              </Text>
            </Box>
            <Box display="flex" alignItems="center" gap={2}>
              <Icon as={FiTag} boxSize={4} color="gray.500" />
              <Badge 
                colorScheme={type === 'income' ? "green" : "red"} 
                variant="outline" 
                borderRadius="md"
                fontSize="xs"
              >
                {transaction.category || 'Uncategorized'}
              </Badge>
            </Box>
          </VStack>

          {/* Botão de deletar melhorado */}
          <Button
            size="sm"
            leftIcon={<FiTrash2 />}
            bgGradient="linear(to-r, red.400, red.600)"
            color="white"
            borderRadius="xl"
            fontWeight="bold"
            _hover={{ 
              bgGradient: "linear(to-r, red.500, red.700)", 
              transform: "translateY(-2px)",
              boxShadow: "0 8px 20px rgba(239, 68, 68, 0.3)"
            }}
            _active={{ transform: "translateY(0)" }}
            onClick={() => onDelete && onDelete(transaction.id)}
            alignSelf="flex-start"
            transition="all 0.2s ease"
          >
            Delete
          </Button>
        </VStack>
      ) : (
        <VStack justify="center" h="full" spacing={4}>
          <Box
            p={6}
            borderRadius="full"
            bg="rgba(255,255,255,0.2)"
            backdropFilter="blur(10px)"
          >
            <Icon 
              as={type === 'income' ? FiTrendingUp : FiTrendingDown} 
              boxSize={12} 
              color="gray.400"
              animation={`${pulse} 3s infinite`}
            />
          </Box>
          <Text 
            textAlign="center" 
            color="gray.500" 
            fontWeight="bold"
            fontSize="lg"
          >
            {type === 'income' ? 'No incomes found' : 'No expenses found'}
          </Text>
          <Text 
            textAlign="center" 
            color="gray.400" 
            fontSize="sm"
          >
            {type === 'income' 
              ? 'Add your first income to get started' 
              : 'Add your first expense to track spending'
            }
          </Text>
        </VStack>
      )}
    </Box>
  );
}
