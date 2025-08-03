// src/components/LandingPage.jsx
import {
  Box, Flex, Heading, Text, Button, VStack, HStack, Link, Container, useDisclosure,
  SimpleGrid, Icon, Image, Badge, Avatar, Stack, Divider, useColorModeValue
} from '@chakra-ui/react';
import { Link as RouterLink } from 'react-router-dom';
import Header from './Header';
import AuthModal from '../modals/AuthModal';
import { useState } from 'react';
import { FiPieChart, FiTrendingUp, FiShield, FiClock, FiSmartphone, FiCheckCircle, FiDollarSign, FiTarget } from 'react-icons/fi';

// Feature component
const Feature = ({ title, text, icon }) => {
  return (
    <VStack
      align="start"
      p={6}
      bgGradient={useColorModeValue('linear(to-br, white, gray.50)', 'linear(to-br, gray.700, gray.800)')}
      rounded="xl"
      shadow="md"
      borderWidth="1px"
      borderColor={useColorModeValue('gray.200', 'gray.600')}
      transition="all 0.3s"
      _hover={{ 
        transform: 'translateY(-5px)', 
        shadow: 'xl',
        borderColor: useColorModeValue('teal.300', 'teal.500')
      }}
    >
      <Flex
        w={12}
        h={12}
        align="center"
        justify="center"
        rounded="full"
        bgGradient={useColorModeValue('linear(to-br, teal.100, teal.200)', 'linear(to-br, teal.800, teal.900)')}
        color={useColorModeValue('teal.600', 'teal.200')}
        mb={4}
        boxShadow="md"
      >
        <Icon as={icon} w={6} h={6} />
      </Flex>
      <Heading as="h3" size="md" mb={2}>
        {title}
      </Heading>
      <Text color={useColorModeValue('gray.600', 'gray.400')}>{text}</Text>
    </VStack>
  );
};

// Testimonial component
const Testimonial = ({ content, name, title, avatar }) => {
  return (
    <Box
      p={6}
      bgGradient={useColorModeValue('linear(to-br, white, gray.50)', 'linear(to-br, gray.700, gray.800)')}
      rounded="xl"
      shadow="md"
      borderWidth="1px"
      borderColor={useColorModeValue('gray.200', 'gray.600')}
      position="relative"
      zIndex={1}
      transition="all 0.3s"
      _hover={{ 
        shadow: 'xl',
        borderColor: useColorModeValue('teal.300', 'teal.500'),
        transform: 'translateY(-2px)'
      }}
    >
      <Text fontSize="lg" mb={4}>
        "{content}"
      </Text>
      <Flex align="center">
        <Avatar src={avatar} size="sm" mr={3} />
        <Box>
          <Text fontWeight="bold">{name}</Text>
          <Text fontSize="sm" color={useColorModeValue('gray.600', 'gray.400')}>
            {title}
          </Text>
        </Box>
      </Flex>
    </Box>
  );
};

export default function LandingPage() {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [mode, setMode] = useState("login");

  const handleLoginClick = () => { setMode("login"); onOpen(); };
  const handleRegisterClick = () => { setMode("register"); onOpen(); };
  
  const bgColor = useColorModeValue('gray.50', 'gray.900');
  const sectionBg = useColorModeValue('white', 'gray.800');

  return (
    <Box bg={bgColor}>
      {/* Header */}
      <Box position="absolute" top={0} w="100%" zIndex="modal">
        <Header
          variant="transparent"
          onLoginClick={handleLoginClick}
          onRegisterClick={handleRegisterClick}
        />
      </Box>

      {/* Auth Modal */}
      <AuthModal isOpen={isOpen} onClose={onClose} mode={mode} />

      {/* Hero Section */}
      <Box
        position="relative"
        zIndex={0}
        h={{ base: '90vh', md: '100vh' }}
        bgGradient="linear(to-r, blue.800, blue.900, purple.800)"
        bgSize="cover"
        bgPos="center"
        _after={{
          content: '""',
          position: 'absolute',
          top: 0, left: 0,
          w: '100%', h: '100%',
          bgGradient: 'linear(to-b, transparent, rgba(0,0,0,0.4))',
          zIndex: 0
        }}
      >
        <VStack
          position="relative"
          zIndex={1}
          h="100%"
          justify="center"
          spacing={8}
          textAlign="center"
          color="white"
          px={4}
        >
          <Badge colorScheme="teal" p={2} rounded="md" fontSize="md">
            Manage your finances with ease
          </Badge>
          <Heading 
            as="h1" 
            fontSize={{ base: '4xl', md: '6xl' }}
            fontWeight="bold"
            lineHeight="1.2"
          >
            Take Control of Your Finances
          </Heading>
          <Text 
            fontSize={{ base: 'lg', md: '2xl' }} 
            maxW="3xl"
            opacity="0.9"
          >
            An intuitive and powerful platform that helps you plan, save, and achieve your financial goals.
          </Text>
          <HStack spacing={6} pt={8}>
            <Button 
              size="lg" 
              bgGradient="linear(to-r, teal.400, blue.500)"
              color="white"
              onClick={handleRegisterClick}
              px={8}
              py={7}
              fontSize="lg"
              fontWeight="bold"
              _hover={{ 
                bgGradient: "linear(to-r, teal.500, blue.600)",
                transform: 'translateY(-2px)', 
                boxShadow: 'xl' 
              }}
            >
              Start For Free
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              color="white" 
              borderWidth={2}
              borderColor="white"
              px={8}
              py={7}
              fontSize="lg"
              _hover={{ 
                bg: 'whiteAlpha.200',
                borderColor: 'teal.300',
                color: 'teal.300'
              }}
              as={RouterLink} 
              to="/learn-more"
            >
              Learn More
            </Button>
          </HStack>
        </VStack>
      </Box>

      {/* Features Section */}
      <Box as="section" py={20} bg={sectionBg}>
        <Container maxW="7xl">
          <VStack spacing={12}>
            <VStack spacing={4} textAlign="center">
              <Heading as="h2" size="2xl">
                Powerful Features
              </Heading>
              <Text fontSize="xl" color={useColorModeValue('gray.600', 'gray.400')} maxW="3xl">
                Everything you need to manage your finances in one place
              </Text>
            </VStack>
            
            <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} spacing={10} w="full">
              <Feature
                icon={FiPieChart}
                title="Smart Budgeting"
                text="Create customized budgets and track your spending in real-time."
              />
              <Feature
                icon={FiTrendingUp}
                title="Financial Analysis"
                text="Visualize your spending habits with detailed charts and reports."
              />
              <Feature
                icon={FiShield}
                title="Guaranteed Security"
                text="Your financial data is protected with end-to-end encryption."
              />
              <Feature
                icon={FiClock}
                title="Future Planning"
                text="Set financial goals and track your progress over time."
              />
              <Feature
                icon={FiSmartphone}
                title="Access Anywhere"
                text="Manage your finances on any device, anytime."
              />
              <Feature
                icon={FiCheckCircle}
                title="Easy to Use"
                text="Intuitive interface designed to simplify financial management."
              />
            </SimpleGrid>
          </VStack>
        </Container>
      </Box>

      {/* How It Works Section */}
      <Box as="section" py={20} bg={bgColor}>
        <Container maxW="7xl">
          <SimpleGrid columns={{ base: 1, lg: 2 }} spacing={10} alignItems="center">
            <Box>
              <VStack align="start" spacing={6}>
                <Badge colorScheme="teal" p={2} rounded="md" fontSize="md">
                  How It Works
                </Badge>
                <Heading as="h2" size="2xl">
                  Simplify your financial life in three steps
                </Heading>
                <Text fontSize="lg" color={useColorModeValue('gray.600', 'gray.400')}>
                  Our platform is designed to make financial management accessible to everyone, regardless of your experience.
                </Text>
                
                <VStack align="start" spacing={6} w="full" pt={4}>
                  <HStack align="start" spacing={4}>
                    <Flex
                      minW={12}
                      h={12}
                      align="center"
                      justify="center"
                      rounded="full"
                      bgGradient="linear(to-br, teal.400, teal.600)"
                      color="white"
                      fontWeight="bold"
                      boxShadow="md"
                    >
                      1
                    </Flex>
                    <VStack align="start" spacing={1}>
                      <Heading as="h3" size="md">
                        Record your transactions
                      </Heading>
                      <Text color={useColorModeValue('gray.600', 'gray.400')}>
                        Add your income and expenses quickly and in an organized way.
                      </Text>
                    </VStack>
                  </HStack>
                  
                  <HStack align="start" spacing={4}>
                    <Flex
                      minW={12}
                      h={12}
                      align="center"
                      justify="center"
                      rounded="full"
                      bgGradient="linear(to-br, teal.400, teal.600)"
                      color="white"
                      fontWeight="bold"
                      boxShadow="md"
                    >
                      2
                    </Flex>
                    <VStack align="start" spacing={1}>
                      <Heading as="h3" size="md">
                        Visualize your spending
                      </Heading>
                      <Text color={useColorModeValue('gray.600', 'gray.400')}>
                        Track where your money goes with intuitive charts.
                      </Text>
                    </VStack>
                  </HStack>
                  
                  <HStack align="start" spacing={4}>
                    <Flex
                      minW={12}
                      h={12}
                      align="center"
                      justify="center"
                      rounded="full"
                      bgGradient="linear(to-br, teal.400, teal.600)"
                      color="white"
                      fontWeight="bold"
                      boxShadow="md"
                    >
                      3
                    </Flex>
                    <VStack align="start" spacing={1}>
                      <Heading as="h3" size="md">
                        Achieve your goals
                      </Heading>
                      <Text color={useColorModeValue('gray.600', 'gray.400')}>
                        Set financial goals and see your progress in real-time.
                      </Text>
                    </VStack>
                  </HStack>
                </VStack>
                
                <Button 
                  bgGradient="linear(to-r, teal.400, blue.500)"
                  color="white"
                  size="lg" 
                  mt={4}
                  _hover={{ 
                    bgGradient: "linear(to-r, teal.500, blue.600)",
                    transform: 'translateY(-1px)',
                    boxShadow: 'lg'
                  }}
                  onClick={handleRegisterClick}
                >
                  Start Now
                </Button>
              </VStack>
            </Box>
            
            <Box 
              rounded="2xl" 
              overflow="hidden" 
              shadow="2xl"
              position="relative"
              bgGradient="linear(to-br, teal.500, blue.600)"
              p={8}
              height="400px"
              display="flex"
              flexDirection="column"
              justifyContent="center"
            >
              <VStack spacing={6} align="start">
                <Heading color="white" size="lg">Professional Dashboard</Heading>
                <Text color="whiteAlpha.900">Track your finances with our intuitive and powerful dashboard</Text>
                
                <HStack spacing={4} mt={4}>
                  <Flex
                    w={10}
                    h={10}
                    align="center"
                    justify="center"
                    rounded="full"
                    bg="whiteAlpha.300"
                    color="white"
                  >
                    <Icon as={FiDollarSign} w={5} h={5} />
                  </Flex>
                  <Flex
                    w={10}
                    h={10}
                    align="center"
                    justify="center"
                    rounded="full"
                    bg="whiteAlpha.300"
                    color="white"
                  >
                    <Icon as={FiPieChart} w={5} h={5} />
                  </Flex>
                  <Flex
                    w={10}
                    h={10}
                    align="center"
                    justify="center"
                    rounded="full"
                    bg="whiteAlpha.300"
                    color="white"
                  >
                    <Icon as={FiTarget} w={5} h={5} />
                  </Flex>
                </HStack>
                
                <Box 
                  bg="whiteAlpha.200" 
                  p={4} 
                  rounded="lg" 
                  mt={6} 
                  w="full"
                  position="relative"
                  _before={{
                    content: '""',
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: '4px',
                    bgGradient: 'linear(to-r, teal.300, blue.300)',
                    borderTopLeftRadius: 'lg',
                    borderTopRightRadius: 'lg'
                  }}
                >
                  <HStack justify="space-between" mb={3}>
                    <Text color="white" fontWeight="bold">Monthly Overview</Text>
                    <Text color="whiteAlpha.700" fontSize="sm">August 2023</Text>
                  </HStack>
                  
                  <HStack spacing={4} justify="space-between">
                    <VStack align="start">
                      <Text color="whiteAlpha.700" fontSize="xs">Income</Text>
                      <Text color="white" fontWeight="bold">£2,840.00</Text>
                    </VStack>
                    
                    <VStack align="start">
                      <Text color="whiteAlpha.700" fontSize="xs">Expenses</Text>
                      <Text color="white" fontWeight="bold">£1,654.00</Text>
                    </VStack>
                    
                    <VStack align="start">
                      <Text color="whiteAlpha.700" fontSize="xs">Savings</Text>
                      <Text color="white" fontWeight="bold">£1,186.00</Text>
                    </VStack>
                  </HStack>
                </Box>
              </VStack>
            </Box>
          </SimpleGrid>
        </Container>
      </Box>

      {/* Testimonials Section */}
      <Box as="section" py={20} bg={sectionBg}>
        <Container maxW="7xl">
          <VStack spacing={12}>
            <VStack spacing={4} textAlign="center">
              <Heading as="h2" size="2xl">
                What Our Users Say
              </Heading>
              <Text fontSize="xl" color={useColorModeValue('gray.600', 'gray.400')} maxW="3xl">
                Thousands of people have already transformed their finances with our platform
              </Text>
            </VStack>
            
            <SimpleGrid columns={{ base: 1, md: 3 }} spacing={10} w="full">
              <Testimonial
                content="Since I started using this app, I finally managed to save for my first house. The spending visualization completely changed my relationship with money."
                name="Anna Smith"
                title="Teacher"
                avatar="https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=100&q=80"
              />
              <Testimonial
                content="Amazing how I was able to identify unnecessary expenses that I didn't even realize I was making. In just 3 months, I've already saved enough for a vacation."
                name="Charles Oliver"
                title="Software Engineer"
                avatar="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=100&q=80"
              />
              <Testimonial
                content="The interface is super intuitive and the reports help me understand exactly where my money is going. I recommend it to anyone who wants to organize their finances."
                name="Mary Costa"
                title="Entrepreneur"
                avatar="https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=100&q=80"
              />
            </SimpleGrid>
          </VStack>
        </Container>
      </Box>

      {/* CTA Section */}
      <Box 
        as="section" 
        py={20} 
        bgGradient="linear(to-r, teal.600, teal.700, blue.700)" 
        color="white"
      >
        <Container maxW="7xl">
          <VStack spacing={8} textAlign="center">
            <Heading as="h2" size="2xl">
              Ready to transform your finances?
            </Heading>
            <Text fontSize="xl" maxW="3xl" opacity="0.9">
              Join thousands of people who are already saving more and achieving their financial dreams.
            </Text>
            <Button 
              size="lg" 
              bgGradient="linear(to-r, white, gray.50)"
              color="teal.600" 
              px={8}
              py={7}
              fontSize="lg"
              fontWeight="bold"
              boxShadow="lg"
              _hover={{ 
                bgGradient: "linear(to-r, gray.50, gray.100)",
                transform: 'translateY(-2px)',
                boxShadow: 'xl'
              }}
              onClick={handleRegisterClick}
            >
              Start For Free
            </Button>
          </VStack>
        </Container>
      </Box>

      {/* Footer */}
      <Box as="footer" bg="gray.900" color="gray.400" py={12}>
        <Container maxW="7xl">
          <Stack direction={{ base: 'column', md: 'row' }} spacing={8} justify="space-between">
            <VStack align="start" spacing={4} minW={{ md: '300px' }}>
              <Heading as="h3" size="md" color="white">
                Personal Budget
              </Heading>
              <Text>Transforming how people manage their finances since 2023.</Text>
            </VStack>
            
            <SimpleGrid columns={{ base: 1, md: 3 }} spacing={8} flex={1}>
              <VStack align="start">
                <Heading as="h4" size="sm" color="white" mb={4}>
                  Product
                </Heading>
                <Link>Features</Link>
                <Link>Plans</Link>
                <Link>Security</Link>
                <Link>Updates</Link>
              </VStack>
              
              <VStack align="start">
                <Heading as="h4" size="sm" color="white" mb={4}>
                  Company
                </Heading>
                <Link>About Us</Link>
                <Link>Careers</Link>
                <Link>Blog</Link>
                <Link>Contact</Link>
              </VStack>
              
              <VStack align="start">
                <Heading as="h4" size="sm" color="white" mb={4}>
                  Support
                </Heading>
                <Link>Help</Link>
                <Link>FAQ</Link>
                <Link>Community</Link>
                <Link>Tutorials</Link>
              </VStack>
            </SimpleGrid>
          </Stack>
          
          <Divider my={8} borderColor="gray.800" />
          
          <Flex direction={{ base: 'column', md: 'row' }} justify="space-between" align="center">
            <Text>© 2023 Personal Budget. All rights reserved.</Text>
            <HStack spacing={4} mt={{ base: 4, md: 0 }}>
              <Link>Terms of Service</Link>
              <Link>Privacy Policy</Link>
            </HStack>
          </Flex>
        </Container>
      </Box>
    </Box>
  );
}
