import { Box, Text } from '@chakra-ui/react';

export default function DashboardFooter() {
  return (
    <Box
      mt={8}
      p={4}
      borderRadius="lg"
      bgGradient="linear(to-r, blue.700, purple.700)"
      color="white"
      textAlign="center"
      fontSize="sm"
      boxShadow="md"
    >
      <Text>
        Personal Budget © {new Date().getFullYear()} | Your Financial Success Partner
      </Text>
    </Box>
  );
}
