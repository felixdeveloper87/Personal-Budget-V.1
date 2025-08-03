import React, { useState, useEffect } from 'react';
import {
    Modal, ModalOverlay, ModalContent, ModalHeader, ModalCloseButton,
    ModalBody, ModalFooter, FormControl, FormLabel, Input, Select,
    Checkbox, Button, Text, VStack, useToast, Box, HStack
} from '@chakra-ui/react';
import { useAccounts } from '../context/BankAccountContext';

function formatDateForInput(date) {
  return date.toISOString().split("T")[0];
}

const AddExpenseModal = ({ isOpen, onClose, accountId, addExpense }) => {
  const toast = useToast();

  const [formData, setFormData] = useState({
    description: '',
    amount: '',
    date: '',
    category: '',
    paymentMethod: '',
    recurring: false,
    recurrencePattern: '',
    isFixedExpense: false
  });

  useEffect(() => {
    if (isOpen) {
      setFormData({
        description: '',
        amount: '',
        date: '',
        category: '',
        paymentMethod: '',
        recurring: false,
        recurrencePattern: '',
        isFixedExpense: false
      });
      setErrors({});
    }
  }, [isOpen]);

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });

    if (errors[name]) {
      setErrors({ ...errors, [name]: null });
    }
  };

  const resolveDate = (dateValue) => {
    if (dateValue === "today") {
      return new Date().toISOString().split("T")[0];
    } else if (dateValue === "yesterday") {
      return new Date(Date.now() - 86400000).toISOString().split("T")[0];
    }
    return dateValue; // já deve estar no formato yyyy-MM-dd
  };


  const validateForm = () => {
    const newErrors = {};
    if (!formData.description.trim()) newErrors.description = 'Description is required';
    if (!formData.amount || parseFloat(formData.amount) <= 0) newErrors.amount = 'Amount must be greater than zero';
    if (!formData.date) newErrors.date = 'Date is required';
    if (!formData.category) newErrors.category = 'Category is required';
    if (!formData.paymentMethod) newErrors.paymentMethod = 'Payment method is required';
    if (formData.recurring && !formData.recurrencePattern) newErrors.recurrencePattern = 'Recurrence pattern is required';
    return newErrors;
  };

  const handleSubmit = async () => {
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);

    try {
      const payload = {
        description: formData.description,
        amount: parseFloat(formData.amount),
        date: resolveDate(formData.date),
        category: formData.category,
        paymentMethod: formData.paymentMethod,
        recurring: formData.recurring,
        recurrencePattern: formData.recurrencePattern,
        fixedExpense: formData.isFixedExpense, // <- ⚠️ esse é o nome que o backend espera
        accountId: Number(accountId)
      };

      await addExpense(payload);

      toast({ title: 'Expense added', status: 'success', duration: 3000, isClosable: true });
      onClose();
      setFormData({
        description: '',
        amount: '',
        date: '',
        category: '',
        paymentMethod: '',
        recurring: false,
        recurrencePattern: '',
        isFixedExpense: false
      });
      setErrors({});
    } catch {
      toast({ title: 'Error saving expense', status: 'error', duration: 4000, isClosable: true });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="lg" isCentered>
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
          bgGradient="linear(to-r, red.400, red.600)" 
          color="white"
          borderTopRadius="xl"
          py={4}
        >
          Add New Expense
        </Box>
        <ModalCloseButton color="white" />
        <ModalBody pt={6}>
          <VStack spacing={4}>
            <FormControl isInvalid={!!errors.description}>
              <FormLabel>Description</FormLabel>
              <Input name="description" value={formData.description} onChange={handleChange} />
              {errors.description && <Text color="red.500">{errors.description}</Text>}
            </FormControl>

            <FormControl isInvalid={!!errors.amount}>
              <FormLabel>Amount (£)</FormLabel>
              <Input name="amount" type="number" step="0.01" value={formData.amount} onChange={handleChange} />
              {errors.amount && <Text color="red.500">{errors.amount}</Text>}
            </FormControl>

            <FormControl isInvalid={!!errors.date}>
              <FormLabel>Date</FormLabel>

              <Button
                size="sm"
                mr={2}
                bgGradient="linear(to-r, red.400, red.500)"
                color="white"
                borderRadius="md"
                fontWeight="medium"
                boxShadow="0 2px 8px rgba(245, 101, 101, 0.3)"
                _hover={{
                  bgGradient: "linear(to-r, red.500, red.600)",
                  transform: "translateY(-1px)",
                  boxShadow: "0 4px 12px rgba(245, 101, 101, 0.4)"
                }}
                onClick={() => setFormData({ ...formData, date: "today" })}
              >
                Today
              </Button>
              <Button
                size="sm"
                bgGradient="linear(to-r, red.400, red.500)"
                color="white"
                borderRadius="md"
                fontWeight="medium"
                boxShadow="0 2px 8px rgba(245, 101, 101, 0.3)"
                _hover={{
                  bgGradient: "linear(to-r, red.500, red.600)",
                  transform: "translateY(-1px)",
                  boxShadow: "0 4px 12px rgba(245, 101, 101, 0.4)"
                }}
                onClick={() => setFormData({ ...formData, date: "yesterday" })}
              >
                Yesterday
              </Button>

              <Input
                name="date"
                type="date"
                value={
                  formData.date === "today"
                    ? formatDateForInput(new Date())
                    : formData.date === "yesterday"
                      ? formatDateForInput(new Date(Date.now() - 86400000))
                      : formData.date
                }
                onChange={handleChange}
                mt={2}
              />

              {errors.date && <Text color="red.500">{errors.date}</Text>}
            </FormControl>

            <FormControl isInvalid={!!errors.category}>
              <FormLabel>Category</FormLabel>
              <Select name="category" value={formData.category} onChange={handleChange}>
                <option value="">Select</option>
                <option value="HOUSING">Housing</option>
                <option value="UTILITIES">Utilities</option>
                <option value="FOOD">Food</option>
                <option value="TRANSPORTATION">Transportation</option>
                <option value="ENTERTAINMENT">Entertainment</option>
                <option value="HEALTHCARE">Healthcare</option>
                <option value="EDUCATION">Education</option>
                <option value="SHOPPING">Shopping</option>
                <option value="TRAVEL">Travel</option>
                <option value="DEBT">Debt</option>
                <option value="OTHER">Other</option>
              </Select>
              {errors.category && <Text color="red.500">{errors.category}</Text>}
            </FormControl>

            <FormControl isInvalid={!!errors.paymentMethod}>
              <FormLabel>Payment Method</FormLabel>
              <Select name="paymentMethod" value={formData.paymentMethod} onChange={handleChange}>
                <option value="">Select</option>
                <option value="CREDIT_CARD">Credit Card</option>
                <option value="DEBIT_CARD">Debit Card</option>
                <option value="CASH">Cash</option>
                <option value="BANK_TRANSFER">Bank Transfer</option>
                <option value="PAYPAL">PayPal</option>
                <option value="OTHER">Other</option>
              </Select>
              {errors.paymentMethod && <Text color="red.500">{errors.paymentMethod}</Text>}
            </FormControl>

            <Checkbox name="isFixedExpense" isChecked={formData.isFixedExpense} onChange={handleChange}>
              Fixed Expense
            </Checkbox>

            <Checkbox name="recurring" isChecked={formData.recurring} onChange={handleChange}>
              Recurring Expense
            </Checkbox>

            {formData.recurring && (
              <FormControl isInvalid={!!errors.recurrencePattern}>
                <FormLabel>Recurrence Pattern</FormLabel>
                <Select name="recurrencePattern" value={formData.recurrencePattern} onChange={handleChange}>
                  <option value="">Select</option>
                  <option value="WEEKLY">Weekly</option>
                  <option value="MONTHLY">Monthly</option>
                  <option value="QUARTERLY">Quarterly</option>
                  <option value="YEARLY">Yearly</option>
                </Select>
                {errors.recurrencePattern && <Text color="red.500">{errors.recurrencePattern}</Text>}
              </FormControl>
            )}
          </VStack>
        </ModalBody>

        <ModalFooter bgGradient="linear(to-b, white, gray.50)" borderBottomRadius="xl">
          <Button 
            bgGradient="linear(to-r, red.400, red.500)" 
            color="white"
            fontWeight="semibold"
            borderRadius="lg"
            px={6}
            boxShadow="0 4px 12px rgba(245, 101, 101, 0.3)"
            _hover={{ 
              bgGradient: "linear(to-r, red.500, red.600)", 
              boxShadow: "0 6px 20px rgba(245, 101, 101, 0.4)",
              transform: "translateY(-2px)"
            }}
            _active={{
              transform: "translateY(0px)",
              boxShadow: "0 2px 8px rgba(245, 101, 101, 0.3)"
            }}
            onClick={handleSubmit} 
            isLoading={isSubmitting} 
            mr={3}
          >
            Save Expense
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

export default AddExpenseModal;
