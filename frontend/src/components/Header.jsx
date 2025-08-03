// src/components/Header.jsx
import {
    Flex,
    Spacer,
    Text,
    Button,
    HStack,
    Link,
    Menu,
    MenuButton,
    MenuList,
    MenuItem,
    Icon,
    Box,
    useColorModeValue
} from "@chakra-ui/react";
import React from "react";
import { Link as RouterLink } from "react-router-dom";
import { FiMenu, FiHome, FiPieChart, FiSettings, FiHelpCircle } from "react-icons/fi";
import { useAuth } from "../context/AuthContext";
import { SignOutButton } from "./CustomButtons";
import ThemeToggle from "./ThemeToggle";

const Header = ({
    variant = 'default',
    onLoginClick,
    onRegisterClick
}) => {
    const { user, logout } = useAuth();
    const username = user?.username;

    const headerBg = useColorModeValue(
        variant === 'transparent' ? 'transparent' : "linear(to-r, blue.600, teal.600, purple.600)",
        variant === 'transparent' ? 'transparent' : "linear(to-r, blue.800, teal.800, purple.800)"
    );

    const headerStyles = variant === 'transparent' ? {
        bg: 'transparent',
        color: 'white',
        boxShadow: 'none'
    } : {
        bgGradient: headerBg,
        color: "white",
        boxShadow: "0 10px 30px rgba(0,0,0,0.2)"
    };

    const userBoxBg = useColorModeValue(
        "whiteAlpha.200",
        "whiteAlpha.100"
    );

    return (
        <Flex
            p={4}
            align="center"
            borderRadius="xl"
            justify="space-between"
            position="relative"
            zIndex="modal"
            {...headerStyles}
        >
            {/* Logo/Title with Link */}
            <HStack spacing={4}>
                <Link 
                    as={RouterLink} 
                    to="/" 
                    _hover={{ textDecoration: 'none' }}
                >
                    <Text 
                        fontSize="2xl" 
                        fontWeight="black"
                        bgGradient="linear(to-r, yellow.200, yellow.400, orange.300)"
                        bgClip="text"
                        _hover={{ 
                            bgGradient: "linear(to-r, yellow.300, yellow.500, orange.400)",
                            transform: "scale(1.05)"
                        }}
                        transition="all 0.3s ease"
                    >
                        💰 Personal Budget
                    </Text>
                </Link>
                
                {/* Navigation Menu for logged users */}
                {username && (
                    <Menu>
                        <MenuButton
                            as={Button}
                            variant="ghost"
                            color="white"
                            borderRadius="xl"
                            _hover={{ 
                                bg: 'whiteAlpha.200',
                                transform: 'scale(1.05)'
                            }}
                            _active={{ bg: 'whiteAlpha.300' }}
                            transition="all 0.2s ease"
                        >
                            <Icon as={FiMenu} boxSize={6} />
                        </MenuButton>
                        <MenuList 
                            bg={useColorModeValue("white", "gray.800")}
                            borderColor={useColorModeValue("gray.200", "gray.600")}
                            boxShadow="0 20px 40px rgba(0,0,0,0.15)"
                            borderRadius="xl"
                        >
                            <MenuItem 
                                icon={<FiHome />}
                                _hover={{ bg: useColorModeValue('blue.50', 'blue.900') }}
                                as={RouterLink}
                                to="/"
                                borderRadius="lg"
                                mx={2}
                                my={1}
                            >
                                Dashboard
                            </MenuItem>
                            <MenuItem 
                                icon={<FiPieChart />}
                                _hover={{ bg: useColorModeValue('teal.50', 'teal.900') }}
                                borderRadius="lg"
                                mx={2}
                                my={1}
                            >
                                Analytics
                            </MenuItem>
                            <MenuItem 
                                icon={<FiSettings />}
                                _hover={{ bg: useColorModeValue('purple.50', 'purple.900') }}
                                borderRadius="lg"
                                mx={2}
                                my={1}
                            >
                                Settings
                            </MenuItem>
                            <MenuItem 
                                icon={<FiHelpCircle />}
                                _hover={{ bg: useColorModeValue('orange.50', 'orange.900') }}
                                borderRadius="lg"
                                mx={2}
                                my={1}
                            >
                                Help & Support
                            </MenuItem>
                        </MenuList>
                    </Menu>
                )}
            </HStack>

            <Spacer />

            {username ? (
                <HStack spacing={4}>
                    <ThemeToggle />
                    <Box
                        bg={userBoxBg}
                        px={4}
                        py={3}
                        borderRadius="xl"
                        backdropFilter="blur(15px)"
                        border="1px solid rgba(255,255,255,0.2)"
                    >
                        <Text fontSize="sm" fontWeight="bold">
                            Hello, <Text as="span" color="yellow.300" fontWeight="black">{username}</Text>! 👋
                        </Text>
                    </Box>
                    <SignOutButton onClick={logout} />
                </HStack>
            ) : (
                <HStack spacing={4}>
                    <ThemeToggle />
                    <Button
                        variant="link"
                        onClick={onLoginClick}
                        color={variant === 'transparent' ? 'white' : 'white'}
                        fontWeight="bold"
                        fontSize="lg"
                        _hover={{ 
                            color: 'yellow.300',
                            transform: 'translateY(-2px)'
                        }}
                        transition="all 0.3s ease"
                    >
                        Login
                    </Button>
                    <Button 
                        bgGradient="linear(135deg, yellow.400, orange.400, red.400)"
                        color="white"
                        fontWeight="black"
                        px={8}
                        py={6}
                        borderRadius="xl"
                        fontSize="lg"
                        _hover={{ 
                            bgGradient: "linear(135deg, yellow.500, orange.500, red.500)", 
                            boxShadow: "0 10px 30px rgba(237, 137, 54, 0.4)",
                            transform: 'translateY(-3px) scale(1.05)'
                        }}
                        _active={{
                            transform: 'translateY(-1px) scale(1.02)'
                        }}
                        transition="all 0.3s ease"
                        onClick={onRegisterClick}
                    >
                        🚀 Start your free Trial
                    </Button>
                </HStack>
            )}
        </Flex>
    );
};

export default Header;
