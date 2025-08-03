import React, { useState, useMemo, useRef } from 'react';
import {
  VStack,
  HStack,
  Box,
  Text,
  Progress,
  Button,
  IconButton,
  Badge,
  Stat,
  StatLabel,
  StatNumber,
  StatHelpText,
  SimpleGrid,
  Alert,
  AlertIcon,
  useColorModeValue,
  Skeleton,
  Menu,
  MenuButton,
  MenuList,
  MenuItem,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  ModalCloseButton,
  FormControl,
  FormLabel,
  NumberInput,
  NumberInputField,
  NumberInputStepper,
  NumberIncrementStepper,
  NumberDecrementStepper,
  AlertDialog,
  AlertDialogBody,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogContent,
  AlertDialogOverlay,
  useDisclosure,
  useToast,
} from '@chakra-ui/react';
import { FiMoreVertical, FiPlus, FiEdit, FiTrash2, FiSave, FiX } from 'react-icons/fi';
import { formatCurrency, formatDate } from '../../utils/formatters';
import { GOAL_CATEGORIES } from '../../utils/constants';

function GoalCard({ goal, onUpdateProgress, onDeleteGoal, onEdit }) {
  const bgColor = useColorModeValue('white', 'gray.700');
  const borderColor = useColorModeValue('gray.200', 'gray.600');
  const { isOpen: isAddOpen, onOpen: onAddOpen, onClose: onAddClose } = useDisclosure();
  const {
    isOpen: isDeleteConfirmOpen,
    onOpen: onDeleteConfirmOpen,
    onClose: onDeleteConfirmClose,
  } = useDisclosure();
  const cancelRef = useRef(null);
  const [progressAmount, setProgressAmount] = useState('');
  const [isEditingProgress, setIsEditingProgress] = useState(false);
  const [currentAmountEdit, setCurrentAmountEdit] = useState(goal.currentAmount);
  const toast = useToast();

  const category = useMemo(
    () => GOAL_CATEGORIES.find((cat) => cat.value === goal.category),
    [goal.category]
  );

  const progressPercentage = useMemo(
    () => Math.min(100, (goal.currentAmount / goal.targetAmount) * 100),
    [goal.currentAmount, goal.targetAmount]
  );

  const isCompleted = progressPercentage >= 100;
  const remainingAmount = useMemo(
    () => Math.max(0, goal.targetAmount - goal.currentAmount),
    [goal.targetAmount, goal.currentAmount]
  );

  const handleAddProgress = async () => {
    const amt = parseFloat(progressAmount);
    if (isNaN(amt) || amt <= 0) {
      toast({
        title: 'Invalid amount',
        description: 'Please enter a valid amount greater than 0',
        status: 'error',
        duration: 3000,
        isClosable: true,
      });
      return;
    }
    try {
      await onUpdateProgress(goal.id, amt);
      setProgressAmount('');
      onAddClose();
      toast({
        title: 'Progress updated',
        description: `Added ${formatCurrency(amt)} to "${goal.name}"`,
        status: 'success',
        duration: 3000,
        isClosable: true,
      });
    } catch (err) {
      toast({
        title: 'Error updating progress',
        description: 'Please try again',
        status: 'error',
        duration: 3000,
        isClosable: true,
      });
    }
  };

  const handleUpdateCurrentAmount = async () => {
    const newAmount = parseFloat(currentAmountEdit);
    if (isNaN(newAmount) || newAmount < 0) {
      toast({
        title: 'Invalid amount',
        description: 'Please enter a valid amount greater than or equal to 0',
        status: 'error',
        duration: 3000,
        isClosable: true,
      });
      return;
    }

    if (newAmount > goal.targetAmount) {
      toast({
        title: 'Amount exceeds target',
        description: 'Current amount cannot exceed the target amount',
        status: 'warning',
        duration: 3000,
        isClosable: true,
      });
      return;
    }

    try {
      await onUpdateProgress(goal.id, newAmount);
      setIsEditingProgress(false);
      toast({
        title: 'Progress updated',
        description: `Updated "${goal.name}" to ${formatCurrency(newAmount)}`,
        status: 'success',
        duration: 3000,
        isClosable: true,
      });
    } catch (err) {
      toast({
        title: 'Error updating progress',
        description: 'Please try again',
        status: 'error',
        duration: 3000,
        isClosable: true,
      });
      setCurrentAmountEdit(goal.currentAmount); // Reset to original value
    }
  };

  const handleCancelEdit = () => {
    setCurrentAmountEdit(goal.currentAmount);
    setIsEditingProgress(false);
  };

  const handleDelete = async () => {
    try {
      await onDeleteGoal(goal.id);
      toast({
        title: 'Goal deleted',
        description: `"${goal.name}" has been removed`,
        status: 'info',
        duration: 3000,
        isClosable: true,
      });
    } catch (err) {
      toast({
        title: 'Error deleting goal',
        description: 'Please try again',
        status: 'error',
        duration: 3000,
        isClosable: true,
      });
    } finally {
      onDeleteConfirmClose();
    }
  };

  return (
    <>
      <Box
        p={6}
        bg={bgColor}
        borderRadius="md"
        border="1px"
        borderColor={borderColor}
        position="relative"
        _hover={{ shadow: 'md' }}
        transition="all 0.2s"
      >
        <HStack justify="space-between" align="start" mb={4}>
          <VStack align="start" spacing={1} flex={1}>
            <HStack spacing={2}>
              <Text fontSize="lg" fontWeight="bold">
                {goal.name}
              </Text>
              {isCompleted && (
                <Badge colorScheme="green" variant="solid">
                  Completed
                </Badge>
              )}
            </HStack>
            <HStack spacing={2} flexWrap="wrap">
              <Badge
                colorScheme={category?.color || 'gray'}
                variant="subtle"
                px={2}
              >
                {category?.label || 'Other'}
              </Badge>
              <Text fontSize="sm" color="gray.500">
                Target: {formatDate(goal.targetDate)}
              </Text>
            </HStack>
            {goal.description && (
              <Text fontSize="sm" color="gray.500" noOfLines={2}>
                {goal.description}
              </Text>
            )}
          </VStack>

          <Menu>
            <MenuButton
              as={IconButton}
              icon={<FiMoreVertical />}
              variant="ghost"
              size="sm"
              aria-label="Actions"
            />
            <MenuList>
              <MenuItem icon={<FiPlus />} onClick={onAddOpen}>
                Add Progress
              </MenuItem>
              {onEdit && (
                <MenuItem icon={<FiEdit />} onClick={() => onEdit(goal)}>
                  Edit Goal
                </MenuItem>
              )}
              <MenuItem
                icon={<FiTrash2 />}
                onClick={onDeleteConfirmOpen}
                color="red.500"
              >
                Delete Goal
              </MenuItem>
            </MenuList>
          </Menu>
        </HStack>

        <VStack spacing={3} align="stretch">
          <HStack justify="space-between">
            <Text fontSize="sm" fontWeight="medium">
              Progress
            </Text>
            <Text fontSize="sm" color="gray.500">
              {formatCurrency(goal.currentAmount)} / {formatCurrency(goal.targetAmount)}
            </Text>
          </HStack>

          <Progress
            value={progressPercentage}
            colorScheme={isCompleted ? 'green' : 'purple'}
            size="lg"
            borderRadius="md"
          />

          <HStack justify="space-between">
            <Text fontSize="sm" color="gray.500">
              {progressPercentage.toFixed(1)}% complete
            </Text>
            <Text fontSize="sm" color="gray.500">
              {formatCurrency(remainingAmount)} remaining
            </Text>
          </HStack>

          {/* Inline Progress Update */}
          <Box 
            p={3} 
            bg={useColorModeValue('gray.50', 'gray.800')} 
            borderRadius="md"
            border="1px"
            borderColor={useColorModeValue('gray.200', 'gray.600')}
          >
            <Text fontSize="xs" color="gray.600" mb={2}>
              Update Progress
            </Text>
            {isEditingProgress ? (
              <HStack spacing={2}>
                <NumberInput
                  size="sm"
                  value={currentAmountEdit}
                  onChange={(value) => setCurrentAmountEdit(Number(value))}
                  min={0}
                  max={goal.targetAmount}
                  precision={2}
                  flex={1}
                >
                  <NumberInputField />
                  <NumberInputStepper>
                    <NumberIncrementStepper />
                    <NumberDecrementStepper />
                  </NumberInputStepper>
                </NumberInput>
                <IconButton
                  icon={<FiSave />}
                  size="sm"
                  colorScheme="green"
                  onClick={handleUpdateCurrentAmount}
                  aria-label="Save progress"
                />
                <IconButton
                  icon={<FiX />}
                  size="sm"
                  variant="ghost"
                  onClick={handleCancelEdit}
                  aria-label="Cancel edit"
                />
              </HStack>
            ) : (
              <HStack spacing={2}>
                <NumberInput
                  size="sm"
                  value={goal.currentAmount}
                  isReadOnly
                  flex={1}
                >
                  <NumberInputField />
                </NumberInput>
                <Button
                  size="sm"
                  colorScheme="purple"
                  variant="outline"
                  onClick={() => {
                    setCurrentAmountEdit(goal.currentAmount);
                    setIsEditingProgress(true);
                  }}
                >
                  Edit
                </Button>
              </HStack>
            )}
          </Box>
        </VStack>

        <SimpleGrid columns={{ base: 1, md: 3 }} spacing={4} mt={4}>
          <Stat size="sm" textAlign="center">
            <StatLabel fontSize="xs">Monthly</StatLabel>
            <StatNumber fontSize="sm">
              {formatCurrency(goal.requiredMonthlySavings)}
            </StatNumber>
            <StatHelpText fontSize="xs">Required</StatHelpText>
          </Stat>
          <Stat size="sm" textAlign="center">
            <StatLabel fontSize="xs">Months Left</StatLabel>
            <StatNumber fontSize="sm">{goal.monthsToTarget}</StatNumber>
            <StatHelpText fontSize="xs">To target</StatHelpText>
          </Stat>
          <Stat size="sm" textAlign="center">
            <StatLabel fontSize="xs">On Track</StatLabel>
            <StatNumber
              fontSize="sm"
              color={goal.onTrack ? 'green.500' : 'red.500'}
            >
              {goal.onTrack ? 'Yes' : 'No'}
            </StatNumber>
            <StatHelpText fontSize="xs">Status</StatHelpText>
          </Stat>
        </SimpleGrid>
      </Box>

      {/* Add Progress Modal */}
      <Modal isOpen={isAddOpen} onClose={onAddClose} isCentered>
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>Add Progress to "{goal.name}"</ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            <FormControl>
              <FormLabel>Amount to Add</FormLabel>
              <NumberInput
                value={progressAmount}
                onChange={(val) => setProgressAmount(val)}
                min={0.01}
                precision={2}
                clampValueOnBlur={false}
              >
                <NumberInputField placeholder="Enter amount..." />
                <NumberInputStepper>
                  <NumberIncrementStepper />
                  <NumberDecrementStepper />
                </NumberInputStepper>
              </NumberInput>
            </FormControl>
          </ModalBody>
          <ModalFooter>
            <Button variant="ghost" mr={3} onClick={onAddClose}>
              Cancel
            </Button>
            <Button colorScheme="purple" onClick={handleAddProgress}>
              Add Progress
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>

      {/* Delete Confirmation */}
      <AlertDialog
        isOpen={isDeleteConfirmOpen}
        leastDestructiveRef={cancelRef}
        onClose={onDeleteConfirmClose}
      >
        <AlertDialogOverlay>
          <AlertDialogContent>
            <AlertDialogHeader fontSize="lg" fontWeight="bold">
              Delete Goal
            </AlertDialogHeader>
            <AlertDialogBody>
              Are you sure you want to delete "<strong>{goal.name}</strong>"? This
              cannot be undone.
            </AlertDialogBody>
            <AlertDialogFooter>
              <Button ref={cancelRef} onClick={onDeleteConfirmClose}>
                Cancel
              </Button>
              <Button colorScheme="red" onClick={handleDelete} ml={3}>
                Delete
              </Button>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialogOverlay>
      </AlertDialog>
    </>
  );
}

export function GoalsList({ goals, onUpdateProgress, onDeleteGoal, onEditGoal, loading }) {
  if (loading) {
    return (
      <VStack spacing={4}>
        {[1, 2, 3].map((i) => (
          <Skeleton key={i} height="220px" borderRadius="md" />
        ))}
      </VStack>
    );
  }

  if (!goals || goals.length === 0) {
    return (
      <Alert status="info" variant="subtle" borderRadius="md">
        <AlertIcon />
        <VStack align="start" spacing={1}>
          <Text fontWeight="bold">No savings goals yet</Text>
          <Text fontSize="sm">
            Create your first savings goal to start tracking your financial progress!
          </Text>
        </VStack>
      </Alert>
    );
  }

  return (
    <VStack spacing={4} align="stretch">
      {goals.map((goal) => (
        <GoalCard
          key={goal.id}
          goal={goal}
          onUpdateProgress={onUpdateProgress}
          onDeleteGoal={onDeleteGoal}
          onEdit={onEditGoal}
        />
      ))}
    </VStack>
  );
}
