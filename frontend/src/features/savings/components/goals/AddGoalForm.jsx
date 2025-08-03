import React from 'react';
import {
  VStack,
  HStack,
  Box,
  Text,
  Input,
  NumberInput,
  NumberInputField,
  NumberInputStepper,
  NumberIncrementStepper,
  NumberDecrementStepper,
  Button,
  FormControl,
  FormLabel,
  FormHelperText,
  Select,
  Alert,
  AlertIcon,
  useColorModeValue,
  InputGroup,
  InputLeftElement,
  Card,
  CardBody,
  Icon,
} from '@chakra-ui/react';
import { FiDollarSign, FiCalendar, FiX } from 'react-icons/fi';
import { GOAL_CATEGORIES } from '../../utils/constants';

export default function AddGoalForm({
  newGoal,
  setNewGoal,
  onAddGoal,
  loading,
  isAddingGoal,
  setIsAddingGoal,
  onCancel, // função para cancelar / fechar
}) {
  const bgColor = useColorModeValue('white', 'gray.700');
  const borderColor = useColorModeValue('gray.200', 'gray.600');

  const handleInputChange = (field, value) => {
    setNewGoal(prev => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!newGoal.name || !newGoal.targetAmount || !newGoal.targetDate) {
      return;
    }

    try {
      await onAddGoal();
      // reset
      setNewGoal({
        name: '',
        description: '',
        targetAmount: '',
        targetDate: '',
        category: 'other',
        monthlyContribution: '',
      });
    } finally {
      // quem controla a visibilidade do form pode decidir; mantemos isAddingGoal como false após sucesso
      setIsAddingGoal(false);
    }
  };

  const isFormValid = newGoal.name && newGoal.targetAmount && newGoal.targetDate;

  return (
    <Card borderRadius="md" boxShadow="sm" border="1px" borderColor={borderColor} bg={bgColor}>
      <CardBody px={{ base: 4, md: 6 }} py={5}>
        <VStack spacing={6} align="stretch">
          <HStack justify="space-between">
            <Text fontSize="lg" fontWeight="bold">
              Add New Savings Goal
            </Text>
            {onCancel && (
              <Button
                variant="ghost"
                size="sm"
                aria-label="Cancel"
                onClick={() => {
                  setIsAddingGoal(false);
                  onCancel();
                }}
                leftIcon={<Icon as={FiX} />}
              >
                Cancel
              </Button>
            )}
          </HStack>

          <form onSubmit={handleSubmit}>
            <VStack spacing={5} align="stretch">
              <Box>
                <VStack spacing={4} align="stretch">
                  {/* Goal Name & Description in grid on md */}
                  <Box
                    display="grid"
                    gridTemplateColumns={{ base: '1fr', md: 'repeat(2, 1fr)' }}
                    gap={4}
                  >
                    <FormControl isRequired>
                      <FormLabel>Goal Name</FormLabel>
                      <Input
                        value={newGoal.name}
                        onChange={(e) => handleInputChange('name', e.target.value)}
                        placeholder="e.g., Emergency Fund"
                        maxLength={50}
                      />
                      <FormHelperText>Give your goal a descriptive name</FormHelperText>
                    </FormControl>
                    <FormControl>
                      <FormLabel>Description (Optional)</FormLabel>
                      <Input
                        value={newGoal.description}
                        onChange={(e) => handleInputChange('description', e.target.value)}
                        placeholder="Brief description of your goal"
                        maxLength={200}
                      />
                    </FormControl>
                  </Box>

                  {/* Category / Target Amount */}
                  <Box
                    display="grid"
                    gridTemplateColumns={{ base: '1fr', md: 'repeat(2, 1fr)' }}
                    gap={4}
                  >
                    <FormControl isRequired>
                      <FormLabel>Category</FormLabel>
                      <Select
                        value={newGoal.category}
                        onChange={(e) => handleInputChange('category', e.target.value)}
                      >
                        {GOAL_CATEGORIES.map((category) => (
                          <option key={category.value} value={category.value}>
                            {category.label}
                          </option>
                        ))}
                      </Select>
                    </FormControl>
                    <FormControl isRequired>
                      <FormLabel>Target Amount ($)</FormLabel>
                      <InputGroup>
                        <InputLeftElement pointerEvents="none">
                          <FiDollarSign color="gray.500" />
                        </InputLeftElement>
                        <NumberInput
                          value={newGoal.targetAmount}
                          onChange={(value) =>
                            handleInputChange('targetAmount', parseFloat(value) || '')
                          }
                          min={1}
                          max={1000000}
                          precision={2}
                          clampValueOnBlur={false}
                        >
                          <NumberInputField pl={8} />
                          <NumberInputStepper>
                            <NumberIncrementStepper />
                            <NumberDecrementStepper />
                          </NumberInputStepper>
                        </NumberInput>
                      </InputGroup>
                    </FormControl>
                  </Box>

                  {/* Target Date / Monthly Contribution */}
                  <Box
                    display="grid"
                    gridTemplateColumns={{ base: '1fr', md: 'repeat(2, 1fr)' }}
                    gap={4}
                  >
                    <FormControl isRequired>
                      <FormLabel>Target Date</FormLabel>
                      <InputGroup>
                        <InputLeftElement pointerEvents="none">
                          <FiCalendar color="gray.500" />
                        </InputLeftElement>
                        <Input
                          type="date"
                          value={newGoal.targetDate}
                          onChange={(e) => handleInputChange('targetDate', e.target.value)}
                          min={new Date().toISOString().split('T')[0]}
                          pl={8}
                        />
                      </InputGroup>
                    </FormControl>
                    <FormControl>
                      <FormLabel>Monthly Contribution ($)</FormLabel>
                      <InputGroup>
                        <InputLeftElement pointerEvents="none">
                          <FiDollarSign color="gray.500" />
                        </InputLeftElement>
                        <NumberInput
                          value={newGoal.monthlyContribution}
                          onChange={(value) =>
                            handleInputChange('monthlyContribution', parseFloat(value) || '')
                          }
                          min={0}
                          max={10000}
                          precision={2}
                          clampValueOnBlur={false}
                        >
                          <NumberInputField pl={8} />
                          <NumberInputStepper>
                            <NumberIncrementStepper />
                            <NumberDecrementStepper />
                          </NumberInputStepper>
                        </NumberInput>
                      </InputGroup>
                      <FormHelperText>Optional: set a monthly savings amount</FormHelperText>
                    </FormControl>
                  </Box>
                </VStack>
              </Box>

              {/* Actions */}
              <HStack justify="flex-end" spacing={3}>
                {onCancel && (
                  <Button
                    variant="ghost"
                    onClick={() => {
                      setIsAddingGoal(false);
                      onCancel();
                    }}
                    disabled={loading}
                  >
                    Cancel
                  </Button>
                )}
                <Button
                  type="submit"
                  colorScheme="purple"
                  isLoading={loading || isAddingGoal}
                  loadingText="Creating Goal..."
                  isDisabled={!isFormValid || loading}
                  size="md"
                >
                  Create Goal
                </Button>
              </HStack>

              {/* Tip */}
              <Alert status="info" variant="subtle" borderRadius="md">
                <AlertIcon />
                <Text fontSize="sm">
                  Tip: Set realistic goals and monthly contributions to stay motivated and on
                  track!
                </Text>
              </Alert>
            </VStack>
          </form>
        </VStack>
      </CardBody>
    </Card>
  );
}
