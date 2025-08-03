import { Box, Text, VStack, HStack, Button } from "@chakra-ui/react";

export default function ExpenseList({ expenses, onDelete }) {
    if (expenses.length === 0) {
        return <Text color="gray.500">No expenses found.</Text>;
    }
    return (
        <VStack align="start" spacing={3}>
            {expenses.map((expense) => (
                <Box 
                    key={expense.id} 
                    p={4} 
                    borderWidth="1px" 
                    borderRadius="lg" 
                    w="100%" 
                    bgGradient="linear(to-r, red.50, orange.50)"
                    borderColor="red.200"
                    boxShadow="sm"
                    _hover={{ boxShadow: "md", transform: "translateY(-1px)" }}
                    transition="all 0.2s"
                >
                    <Text><strong>Description:</strong> {expense.description}</Text>
                    <Text><strong>Amount:</strong> £{expense.amount.toFixed(2)}</Text>
                    <Text><strong>Date:</strong> {expense.date}</Text>
                    <Text><strong>Category:</strong> {expense.category}</Text>
                    {/* <Text><strong>Payment Method:</strong> {expense.paymentMethod}</Text> */}
                    <HStack spacing={2} mt={2}>
                        <Button 
                            size="sm" 
                            bgGradient="linear(to-r, red.400, red.600)"
                            color="white"
                            _hover={{ bgGradient: "linear(to-r, red.500, red.700)", boxShadow: "md" }}
                            onClick={() => onDelete(expense.id)}
                        >
                            Delete
                        </Button>
                    </HStack>
                </Box>
            ))}
        </VStack>
    );
}