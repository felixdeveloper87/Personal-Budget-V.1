import { 
  Box, 
  Skeleton, 
  SkeletonText, 
  VStack, 
  HStack, 
  SkeletonCircle,
  useColorModeValue
} from '@chakra-ui/react';
import { keyframes } from '@emotion/react';

const shimmer = keyframes`
  0% { background-position: -200px 0; }
  100% { background-position: calc(200px + 100%) 0; }
`;

export const TransactionCardSkeleton = () => {
  const bg = useColorModeValue('gray.100', 'gray.700');
  
  return (
    <Box
      p={6}
      h="240px"
      w={{ base: "100%", md: "320px" }}
      borderRadius="2xl"
      bg={bg}
      position="relative"
      overflow="hidden"
      _before={{
        content: '""',
        position: "absolute",
        top: 0, left: 0, right: 0, bottom: 0,
        background: `linear-gradient(
          90deg,
          transparent,
          rgba(255,255,255,0.4),
          transparent
        )`,
        backgroundSize: "200px 100%",
        animation: `${shimmer} 1.5s infinite`,
      }}
    >
      <VStack align="start" spacing={4} h="full">
        <HStack justify="space-between" w="full">
          <SkeletonCircle size="8" />
          <Skeleton height="20px" width="60px" borderRadius="full" />
        </HStack>
        <Skeleton height="24px" width="80%" />
        <Box 
          bg="rgba(255,255,255,0.3)" 
          px={4} 
          py={2} 
          borderRadius="xl"
          w="full"
        >
          <Skeleton height="32px" width="60%" />
        </Box>
        <VStack align="stretch" spacing={2} flex={1} w="full">
          <Skeleton height="16px" width="70%" />
          <Skeleton height="20px" width="50%" borderRadius="md" />
        </VStack>
        <Skeleton height="32px" width="80px" borderRadius="xl" />
      </VStack>
    </Box>
  );
};

export const OverviewCardSkeleton = () => {
  const bg = useColorModeValue('gray.100', 'gray.700');
  
  return (
    <Box
      p={8}
      borderRadius="2xl"
      bg={bg}
      position="relative"
      overflow="hidden"
      _before={{
        content: '""',
        position: "absolute",
        top: 0, left: 0, right: 0, bottom: 0,
        background: `linear-gradient(
          90deg,
          transparent,
          rgba(255,255,255,0.4),
          transparent
        )`,
        backgroundSize: "200px 100%",
        animation: `${shimmer} 1.5s infinite`,
      }}
    >
      <VStack spacing={6} align="stretch">
        <HStack justify="space-between">
          <VStack align="start" spacing={2}>
            <Skeleton height="16px" width="120px" />
            <Skeleton height="32px" width="200px" />
          </VStack>
          <Skeleton height="24px" width="80px" borderRadius="full" />
        </HStack>
        
        <Box p={6} borderRadius="xl" bg="rgba(255,255,255,0.3)">
          <VStack spacing={3}>
            <Skeleton height="20px" width="140px" />
            <Skeleton height="48px" width="180px" />
            <Skeleton height="16px" width="100px" />
          </VStack>
        </Box>
        
        <VStack spacing={3}>
          <HStack justify="space-between" w="full">
            <Skeleton height="16px" width="120px" />
            <Skeleton height="16px" width="40px" />
          </HStack>
          <Skeleton height="8px" width="full" borderRadius="full" />
          <Skeleton height="12px" width="80%" />
        </VStack>
      </VStack>
    </Box>
  );
};

export const WelcomeCardSkeleton = () => {
  const bg = useColorModeValue('gray.100', 'gray.700');
  
  return (
    <Box
      px={8} py={10}
      borderRadius="3xl"
      bg={bg}
      mb={8}
      position="relative"
      overflow="hidden"
      _before={{
        content: '""',
        position: "absolute",
        top: 0, left: 0, right: 0, bottom: 0,
        background: `linear-gradient(
          90deg,
          transparent,
          rgba(255,255,255,0.4),
          transparent
        )`,
        backgroundSize: "200px 100%",
        animation: `${shimmer} 1.5s infinite`,
      }}
    >
      <Box p={8} borderRadius="2xl" bg="rgba(255,255,255,0.3)">
        <HStack justify="space-between" wrap="wrap" gap={8}>
          <Box maxW={{ base: "full", lg: "50%" }}>
            <Skeleton height="40px" width="300px" mb={4} />
            <SkeletonText mt="4" noOfLines={3} spacing="4" skeletonHeight="2" />
            <HStack mt={6}>
              <SkeletonCircle size="12" />
              <VStack align="start" spacing={1}>
                <Skeleton height="20px" width="150px" />
                <Skeleton height="16px" width="120px" />
              </VStack>
            </HStack>
          </Box>
          
          <Box maxW={{ base: "full", lg: "45%" }}>
            <Skeleton height="24px" width="200px" mb={4} />
            <Box
              display="grid"
              gridTemplateColumns={{ base: "repeat(2, 1fr)", md: "repeat(3, 1fr)" }}
              gap={4}
            >
              {[...Array(6)].map((_, index) => (
                <VStack key={index} p={4} borderRadius="xl" bg="rgba(255,255,255,0.3)">
                  <SkeletonCircle size="12" />
                  <Skeleton height="16px" width="80px" />
                  <Skeleton height="12px" width="60px" />
                </VStack>
              ))}
            </Box>
          </Box>
        </HStack>
      </Box>
    </Box>
  );
};