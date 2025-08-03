import React, { useState, useEffect } from 'react';
import {
  Modal, ModalOverlay, ModalContent, ModalHeader, ModalCloseButton,
  ModalBody, ModalFooter, FormControl, FormLabel, Input, Select,
  Checkbox, Button, Text, VStack, useToast, Box, HStack
} from '@chakra-ui/react';


function formatDateForInput(date) {
  return date.toISOString().split("T")[0];
}


const AddIncomeModal = ({ isOpen, onClose, accountId, addIncome }) => {
  const toast = useToast();

  console.log(accountId)

  const [formData, setFormData] = useState({
    source: '',
    amount: '',
    date: '',
    account: accountId || '',
    category: '',
    recurring: false,
    recurrencePattern: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setFormData({
        source: '',
        amount: '',
        date: '',
        account: accountId || '',
        category: '',
        recurring: false,
        recurrencePattern: ''
      });
      setErrors({});
    }
  }, [isOpen, accountId]);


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
    if (!formData.source.trim()) newErrors.source = 'Income source is required';
    if (!formData.amount || parseFloat(formData.amount) <= 0) newErrors.amount = 'Amount must be greater than zero';
    if (!formData.date) newErrors.date = 'Date is required';
    if (!formData.category) newErrors.category = 'Category is required';
    if (formData.recurring && !formData.recurrencePattern) newErrors.recurrencePattern = 'Please specify a recurrence pattern';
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
        source: formData.source,
        amount: parseFloat(formData.amount),
        date: resolveDate(formData.date),
        category: formData.category,
        recurring: formData.recurring,
        recurrencePattern: formData.recurrencePattern,
        account: Number(accountId)
      };

      console.log("📤 Enviando income (formatado):", payload);

      await addIncome(payload);

      toast({
        title: 'Income successfully recorded!',
        status: 'success',
        duration: 3000,
        isClosable: true
      });

      setFormData({
        source: '',
        amount: '',
        date: '',
        account: accountId || '',
        category: '',
        recurring: false,
        recurrencePattern: ''
      });

      setErrors({});
      onClose();


    } catch (error) {
      toast({
        title: 'Error recording income.',
        description: 'Please try again.',
        status: 'error',
        duration: 4000,
        isClosable: true
      });
    } finally {
      setIsSubmitting(false);
    }
  };


  return (
    <Modal isOpen={isOpen} onClose={onClose} isCentered size="lg">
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
          bgGradient="linear(to-r, green.400, green.600)" 
          color="white"
          borderTopRadius="xl"
          py={4}
        >
          Add New Income
        </Box>
        <ModalCloseButton color="white" />
        <ModalBody pt={6}>
          <VStack spacing={4} align="stretch">
            <FormControl isInvalid={!!errors.source}>
              <FormLabel>Income Source</FormLabel>
              <Input name="source" value={formData.source} onChange={handleChange} placeholder="e.g. Salary, Freelance" />
              {errors.source && <Text color="red.500" fontSize="sm">{errors.source}</Text>}
            </FormControl>

            <FormControl isInvalid={!!errors.amount}>
              <FormLabel>Amount (£)</FormLabel>
              <Input name="amount" type="number" step="0.01" value={formData.amount} onChange={handleChange} />
              {errors.amount && <Text color="red.500" fontSize="sm">{errors.amount}</Text>}
            </FormControl>

            <FormControl isInvalid={!!errors.date}>
              <FormLabel>Date</FormLabel>

              <Button
                size="sm"
                mr={2}
                bgGradient="linear(to-r, blue.400, blue.600)"
                color="white"
                borderRadius="lg"
                _hover={{ 
                  bgGradient: "linear(to-r, blue.500, blue.700)",
                  transform: "translateY(-1px)",
                  boxShadow: "0 4px 12px rgba(66, 153, 225, 0.3)"
                }}
                onClick={() => setFormData({ ...formData, date: "today" })}
              >
                Today
              </Button>
              <Button
                size="sm"
                bgGradient="linear(to-r, purple.400, purple.600)"
                color="white"
                borderRadius="lg"
                _hover={{ 
                  bgGradient: "linear(to-r, purple.500, purple.700)",
                  transform: "translateY(-1px)",
                  boxShadow: "0 4px 12px rgba(159, 122, 234, 0.3)"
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
                <option value="SALARY">Salary</option>
                <option value="INVESTMENT">Investment</option>
                <option value="GIFT">Gift</option>
                <option value="BONUS">Bonus</option>
                <option value="REFUND">Refund</option>
                <option value="OTHER">Other</option>
              </Select>
              {errors.category && <Text color="red.500" fontSize="sm">{errors.category}</Text>}
            </FormControl>

            <Checkbox name="recurring" isChecked={formData.recurring} onChange={handleChange}>
              Recurring Income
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
                {errors.recurrencePattern && <Text color="red.500" fontSize="sm">{errors.recurrencePattern}</Text>}
              </FormControl>
            )}
          </VStack>
        </ModalBody>

        <ModalFooter bgGradient="linear(to-b, white, gray.50)" borderBottomRadius="xl">
          <Button 
            bgGradient="linear(to-r, green.400, green.500)" 
            color="white"
            fontWeight="semibold"
            borderRadius="lg"
            px={6}
            boxShadow="0 4px 12px rgba(72, 187, 120, 0.3)"
            _hover={{ 
              bgGradient: "linear(to-r, green.500, green.600)", 
              boxShadow: "0 6px 20px rgba(72, 187, 120, 0.4)",
              transform: "translateY(-2px)"
            }}
            _active={{
              transform: "translateY(0px)",
              boxShadow: "0 2px 8px rgba(72, 187, 120, 0.3)"
            }}
            onClick={handleSubmit} 
            isLoading={isSubmitting} 
            mr={3}
          >
            Save Income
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

export default AddIncomeModal;
