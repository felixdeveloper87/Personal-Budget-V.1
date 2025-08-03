import {
    Modal, ModalOverlay, ModalContent, ModalHeader, ModalBody, ModalFooter,
    ModalCloseButton, Button, FormControl, FormLabel, Input, useToast, VStack, Text, Box
} from '@chakra-ui/react';
import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';

const AuthModal = ({ isOpen, onClose, mode = "login" }) => {
    const [isLogin, setIsLogin] = useState(mode === "login");

    useEffect(() => {
        setIsLogin(mode === "login");
        setForm({
            username: '',
            email: '',
            password: '',
            confirmPassword: ''
        });
    }, [mode, isOpen]);

    const [form, setForm] = useState({
        username: '',
        email: '',
        password: '',
        confirmPassword: ''
    });

    const { login } = useAuth();
    const toast = useToast();

    const toggleForm = () => {
        setForm({ username: '', email: '', password: '', confirmPassword: '' });
        setIsLogin(!isLogin);
    };

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async () => {
        if (!form.username || !form.password || (!isLogin && (!form.email || !form.confirmPassword))) {
            toast({
                title: 'Missing fields',
                description: 'Please fill in all required fields.',
                status: 'error',
                duration: 4000,
                isClosable: true,
            });
            return;
        }
        if (!isLogin && form.password !== form.confirmPassword) {
            toast({
                title: 'Validation error',
                description: 'Passwords do not match.',
                status: 'error',
                duration: 4000,
                isClosable: true,
            });
            return;
        }

        try {
            if (isLogin) {
                const res = await axios.post('http://localhost:8080/api/users/login', {
                    username: form.username,
                    password: form.password
                });
                const { token, username, accountId } = res.data;
                login(token, username, accountId);
                toast({
                    title: 'Successfully logged in!',
                    status: 'success',
                    duration: 3000,
                    isClosable: true,
                });
            } else {
                await axios.post('http://localhost:8080/api/users/register', {
                    username: form.username,
                    email: form.email,
                    password: form.password
                });
                toast({
                    title: 'Account created successfully!',
                    status: 'success',
                    duration: 3000,
                    isClosable: true,
                });
                setIsLogin(true); // opcional: muda para login após registrar
            }
            onClose();
        } catch (err) {
            const message = err.response?.data?.message || 'Something went wrong.';

            const title = message.includes?.('Username') ? 'Username Error' :
                message.includes?.('Email') ? 'Email Error' :
                    'Registration Error';

            toast({
                title,
                description: message,
                status: 'error',
                duration: 4000,
                isClosable: true,
            });
        }

    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} isCentered unmountOnExit>
            <ModalOverlay bg="blackAlpha.300" backdropFilter="blur(10px)" />
            <ModalContent 
                bg="white" 
                boxShadow="2xl"
                borderRadius="xl"
                border="1px solid"
                borderColor="gray.200"
            >
                <Box 
                    as={ModalHeader}
                    bgGradient="linear(to-r, blue.400, teal.400)" 
                    color="white"
                    borderTopRadius="xl"
                    py={4}
                >
                    {isLogin ? 'Login' : 'Register'}
                </Box>
                <ModalCloseButton color="white" />
                <ModalBody pt={6}>
                    <VStack spacing={4}>
                        <FormControl isRequired>
                            <FormLabel>Username</FormLabel>
                            <Input name="username" value={form.username} onChange={handleChange} />
                        </FormControl>

                        {!isLogin && (
                            <FormControl isRequired>
                                <FormLabel>Email</FormLabel>
                                <Input type="email" name="email" value={form.email} onChange={handleChange} />
                            </FormControl>
                        )}

                        <FormControl isRequired>
                            <FormLabel>Password</FormLabel>
                            <Input type="password" name="password" value={form.password} onChange={handleChange} />
                        </FormControl>

                        {!isLogin && (
                            <FormControl isRequired>
                                <FormLabel>Confirm Password</FormLabel>
                                <Input type="password" name="confirmPassword" value={form.confirmPassword} onChange={handleChange} />
                            </FormControl>
                        )}

                        <Text
                            fontSize="sm"
                            color="blue.500"
                            cursor="pointer"
                            onClick={toggleForm}
                        >
                            {isLogin ? "Don't have an account? Register" : "Already have an account? Login"}
                        </Text>
                    </VStack>
                </ModalBody>
                <ModalFooter bgGradient="linear(to-b, white, gray.50)" borderBottomRadius="xl">
                    <Button 
                        bgGradient="linear(to-r, blue.400, teal.400)" 
                        color="white"
                        fontWeight="semibold"
                        borderRadius="lg"
                        px={8}
                        py={6}
                        fontSize="md"
                        boxShadow="0 4px 12px rgba(56, 178, 172, 0.3)"
                        _hover={{ 
                            bgGradient: "linear(to-r, blue.500, teal.500)", 
                            boxShadow: "0 6px 20px rgba(56, 178, 172, 0.4)",
                            transform: "translateY(-2px)"
                        }}
                        _active={{
                            transform: "translateY(0px)",
                            boxShadow: "0 2px 8px rgba(56, 178, 172, 0.3)"
                        }}
                        onClick={handleSubmit}
                        w="full"
                    >
                        {isLogin ? 'Sign In' : 'Create Account'}
                    </Button>
                </ModalFooter>
            </ModalContent>
        </Modal>
    );
};

export default AuthModal;
