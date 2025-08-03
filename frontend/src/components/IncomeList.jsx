import { Box, Text, VStack, HStack, Button } from "@chakra-ui/react";

export default function IncomeList({ incomes, onDelete }) {
  const validIncomes = incomes.filter((income) => income);

  if (incomes.length === 0) {
    return <Text color="gray.500">No incomes found.</Text>;
  }
  return (
    <VStack align="start" spacing={3}>
      {validIncomes.map((income) => (
        <Box
          key={income.id ?? Math.random()}
          p={4}
          borderWidth="1px"
          borderRadius="lg"
          w="100%"
          bgGradient="linear(to-r, green.50, teal.50)"
          borderColor="green.200"
          boxShadow="sm"
          _hover={{ boxShadow: "md", transform: "translateY(-1px)" }}
          transition="all 0.2s"
        >
          <Text><strong>Source:</strong> {income.source}</Text>
          <Text><strong>Amount:</strong> £{income.amount?.toFixed(2)}</Text>
          <Text><strong>Date:</strong> {income.date}</Text>
          <Text><strong>Category:</strong> {income.category}</Text>
          <HStack spacing={2} mt={2}>
            <Button 
              size="sm" 
              bgGradient="linear(to-r, red.400, red.600)"
              color="white"
              _hover={{ bgGradient: "linear(to-r, red.500, red.700)", boxShadow: "md" }}
              onClick={() => onDelete(income.id)}
            >
              Delete
            </Button>
          </HStack>
        </Box>
      ))}
    </VStack>
  );
}