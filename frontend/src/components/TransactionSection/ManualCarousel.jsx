import { useState, useEffect } from 'react';
import { Box, Button, HStack } from '@chakra-ui/react';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import TransactionCard from './TransactionCard';

export default function ManualCarousel({ items = [], type, onDelete }) {
  const displayItems = items.length > 0 ? items : [null];
  const [index, setIndex] = useState(0);

  useEffect(() => setIndex(0), [displayItems.length]);

  return (
    <Box position="relative" h="220px" w="100%">
      <Box px={2} h="220px">
        <TransactionCard transaction={displayItems[index]} type={type} onDelete={onDelete} />
      </Box>

      <HStack spacing={2} position="absolute" bottom="-10px" left="50%" transform="translateX(-50%)">
        {displayItems.map((_, i) => (
          <Box
            key={i}
            w="10px"
            h="10px"
            borderRadius="full"
            bg={i === index ? "blue.500" : "gray.300"}
            cursor="pointer"
            onClick={() => setIndex(i)}
            transition="all 0.2s"
          />
        ))}
      </HStack>

      <Button
        aria-label="Previous"
        size="sm"
        position="absolute"
        left="-30px"
        top="50%"
        transform="translateY(-50%)"
        onClick={() => setIndex(i => Math.max(0, i - 1))}
        isDisabled={index === 0}
        bg="white"
        boxShadow="md"
        borderRadius="full"
      >
        <FiChevronLeft />
      </Button>

      <Button
        aria-label="Next"
        size="sm"
        position="absolute"
        right="-30px"
        top="50%"
        transform="translateY(-50%)"
        onClick={() => setIndex(i => Math.min(displayItems.length - 1, i + 1))}
        isDisabled={index === displayItems.length - 1}
        bg="white"
        boxShadow="md"
        borderRadius="full"
      >
        <FiChevronRight />
      </Button>
    </Box>
  );
}
