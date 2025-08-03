import React, { useState } from 'react';
import { AccountService } from '../services/api';
import {
  Modal, ModalOverlay, ModalContent, ModalHeader,
  ModalFooter, ModalBody, ModalCloseButton,
  Button, FormControl, FormLabel, Input, useToast, Text, Box
} from '@chakra-ui/react';
import { useAccounts } from '../context/BankAccountContext';

function AddAccountModal({ isOpen, onClose }) {
  const [bankName, setBankName] = useState('');
  const [initialBalance, setInitialBalance] = useState('');
  const [error, setError] = useState(null);
  const toast = useToast();
  const { addAccount } = useAccounts();

  const handleSave = async () => {
    if (!bankName.trim()) {
      setError('Bank name is required');
      return;
    }

    try {
      const savedAccount = await AccountService.createAccount({
        name: bankName.trim(),
        balance: parseFloat(initialBalance) || 0
      });

      addAccount(savedAccount);

      toast({
        title: 'Bank account added',
        status: 'success',
        duration: 3000,
        isClosable: true
      });

      setBankName('');
      setInitialBalance('');
      setError(null);
      onClose();
    } catch (error) {
      toast({
        title: 'Error adding account',
        description: 'Could not save the account to the server.',
        status: 'error',
        duration: 4000,
        isClosable: true
      });
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} isCentered>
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
          bgGradient="linear(to-r, orange.400, orange.600)" 
          color="white"
          borderTopRadius="xl"
          py={4}
        >
          Add New Bank Account
        </Box>
        <ModalCloseButton color="white" />
        <ModalBody pb={6} pt={6}>
          <FormControl isInvalid={!!error}>
            <FormLabel>Bank Name</FormLabel>
            <Input
              placeholder="e.g., Monzo, Santander"
              value={bankName}
              onChange={(e) => {
                setBankName(e.target.value);
                if (error) setError(null);
              }}
            />
            {error && <Text color="red.500" fontSize="sm" mt={1}>{error}</Text>}
          </FormControl>

          <FormControl mt={4}>
            <FormLabel>Initial Balance (£)</FormLabel>
            <Input
              type="number"
              step="0.01"
              placeholder="e.g., 1000.00"
              value={initialBalance}
              onChange={(e) => setInitialBalance(e.target.value)}
            />
          </FormControl>
        </ModalBody>

        <ModalFooter bgGradient="linear(to-b, white, gray.50)" borderBottomRadius="xl">
          <Button 
            onClick={handleSave} 
            bgGradient="linear(to-r, orange.400, orange.500)" 
            color="white"
            fontWeight="semibold"
            borderRadius="lg"
            px={6}
            boxShadow="0 4px 12px rgba(251, 146, 60, 0.3)"
            _hover={{ 
              bgGradient: "linear(to-r, orange.500, orange.600)", 
              boxShadow: "0 6px 20px rgba(251, 146, 60, 0.4)",
              transform: "translateY(-2px)"
            }}
            _active={{
              transform: "translateY(0px)",
              boxShadow: "0 2px 8px rgba(251, 146, 60, 0.3)"
            }}
            mr={3}
          >
            Save Account
          </Button>
          <Button 
            onClick={onClose} 
            variant="outline" 
            borderColor="gray.300"
            borderWidth="2px"
            borderRadius="lg"
            fontWeight="medium"
            px={6}
            _hover={{ 
              bg: "gray.50",
              borderColor: "gray.400",
              transform: "translateY(-1px)"
            }}
          >
            Cancel
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
};

export default AddAccountModal;
