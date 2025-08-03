import { VStack, HStack, Text, Button, Box } from '@chakra-ui/react';
import ManualCarousel from "./ManualCarousel";
import SimpleErrorBoundary from './SimpleErrorBoundary';

export default function TransactionCarousel({ title, items, type, onDelete, onOpenListModal }) {
  return (
    <VStack align="stretch" spacing={4}>
      <HStack justify="space-between" align="center">
        <Text fontSize="lg" fontWeight="bold" color={type === 'income' ? "green.700" : "red.700"}>
          {title}
        </Text>
        {items.length > 0 && (
          <Button
            size="sm"
            variant="outline"
            colorScheme={type === 'income' ? "green" : "red"}
            onClick={onOpenListModal}
            _hover={{ bg: type === 'income' ? "green.50" : "red.50" }}
          >
            Show All ({items.length})
          </Button>
        )}
      </HStack>

      <Box position="relative" px={{ base: 4, md: 10 }} h="260px" w="100%" overflow="hidden">
        <SimpleErrorBoundary>
          <ManualCarousel items={items} type={type} onDelete={onDelete} />
        </SimpleErrorBoundary>
      </Box>
    </VStack>
  );
}
