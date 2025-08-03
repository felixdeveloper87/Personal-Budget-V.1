import React, { useEffect } from 'react';
import {
  Modal, ModalOverlay, ModalContent, ModalHeader, ModalBody, ModalCloseButton,
  VStack, HStack, Text, Icon, IconButton, Divider,
  Tabs, TabList, TabPanels, Tab, TabPanel, useColorModeValue, Spinner
} from '@chakra-ui/react';
import { FiTarget, FiRefreshCw } from 'react-icons/fi';

// Hooks
import { useGoals } from '../hooks/useGoals';
import { useSavingsCalculations } from '../hooks/useSavingsCalculations';

// Components
import FinancialOverview from '../components/goals/FinancialOverview';
import AddGoalForm from '../components/goals/AddGoalForm';
import { GoalsList } from '../components/goals/GoalsList';

export default function SavingsGoalsModal({ 
  isOpen, 
  onClose, 
  currentBalance = 0, 
  monthlyIncome = 0, 
  monthlyExpenses = 0 
}) {
  const bgColor = useColorModeValue('white', 'gray.800');

  // Goals management
  const {
    goals,
    loading,
    isAddingGoal,
    setIsAddingGoal,
    newGoal,
    setNewGoal,
    loadGoals,
    addGoal,
    deleteGoal,
    updateGoalProgress
  } = useGoals();

  // Calculations
  const {
    availableMonthlySavings,
    totalMonthlyContributions,
    goalAnalytics
  } = useSavingsCalculations(goals, monthlyIncome, monthlyExpenses, 7);

  // Load goals when modal opens
  useEffect(() => {
    if (isOpen) {
      loadGoals();
    }
  }, [isOpen, loadGoals]);

  const refreshModalData = () => {
    loadGoals();
  };

  if (loading && goals.length === 0) {
    return (
      <Modal isOpen={isOpen} onClose={onClose} size="6xl">
        <ModalOverlay bg="blackAlpha.600" backdropFilter="blur(10px)" />
        <ModalContent bg={bgColor} display="flex" alignItems="center" justifyContent="center" h="400px">
          <Spinner size="xl" color="purple.500" />
          <Text mt={4}>Loading your savings goals...</Text>
        </ModalContent>
      </Modal>
    );
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="6xl">
      <ModalOverlay bg="blackAlpha.600" backdropFilter="blur(10px)" />
      <ModalContent bg={bgColor} maxH="90vh" overflowY="auto">
        <ModalHeader>
          <HStack spacing={3} justify="space-between">
            <HStack spacing={3}>
              <Icon as={FiTarget} color="purple.500" boxSize={6} />
              <Text fontSize="xl" fontWeight="bold">Savings Goals</Text>
            </HStack>
            <IconButton
              icon={<FiRefreshCw />}
              variant="ghost"
              onClick={refreshModalData}
              aria-label="Refresh data"
              colorScheme="purple"
            />
          </HStack>
        </ModalHeader>
        <ModalCloseButton />

        <ModalBody pb={6}>
          <VStack spacing={6} align="stretch">
            {/* Financial Overview */}
            <FinancialOverview
              availableMonthlySavings={availableMonthlySavings}
              totalMonthlyContributions={totalMonthlyContributions}
              totalGoalValue={goalAnalytics.reduce((sum, goal) => sum + goal.targetAmount, 0)}
              goalsCount={goals.length}
            />

            <Divider />

            {/* Main Content Tabs */}
            <Tabs variant="enclosed" colorScheme="purple" isLazy>
              <TabList>
                <Tab>My Goals ({goals.length})</Tab>
                <Tab>Add New Goal</Tab>
              </TabList>

              <TabPanels>
                {/* Goals List Tab */}
                <TabPanel>
                  <GoalsList
                    goals={goalAnalytics}
                    onUpdateProgress={updateGoalProgress}
                    onDeleteGoal={deleteGoal}
                    loading={loading}
                  />
                </TabPanel>

                {/* Add Goal Tab */}
                <TabPanel>
                  <AddGoalForm
                    newGoal={newGoal}
                    setNewGoal={setNewGoal}
                    onAddGoal={addGoal}
                    loading={loading}
                    isAddingGoal={isAddingGoal}
                    setIsAddingGoal={setIsAddingGoal}
                  />
                </TabPanel>
              </TabPanels>
            </Tabs>
          </VStack>
        </ModalBody>
      </ModalContent>
    </Modal>
  );
}