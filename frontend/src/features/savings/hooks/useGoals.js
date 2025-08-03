import { useState, useCallback } from 'react';
import { useToast } from '@chakra-ui/react';
import { goalsAPI } from '../../../services/goalsAPI';
import { INITIAL_GOAL_STATE } from '../utils/constants';

export const useGoals = () => {
  const [goals, setGoals] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isAddingGoal, setIsAddingGoal] = useState(false);
  const [newGoal, setNewGoal] = useState(INITIAL_GOAL_STATE);
  const toast = useToast();

  // Load goals from API
  const loadGoals = useCallback(async () => {
    try {
      setLoading(true);
      const response = await goalsAPI.fetchGoals();
      setGoals(response || []);
    } catch (error) {
      console.error('Error loading goals:', error);
      toast({
        title: 'Error Loading Goals',
        description: 'Failed to load your savings goals. Please try again.',
        status: 'error',
        duration: 5000,
        isClosable: true,
      });
    } finally {
      setLoading(false);
    }
  }, [toast]);

  // Add new goal
  const addGoal = useCallback(async () => {
    if (!newGoal.name || !newGoal.targetDate) {
      toast({
        title: 'Missing Information',
        description: 'Please fill in goal name and target date',
        status: 'warning',
        duration: 3000,
        isClosable: true,
      });
      return;
    }

    try {
      setLoading(true);
      
      const goalData = {
        name: newGoal.name,
        description: newGoal.description || '',
        targetAmount: Number(newGoal.targetAmount) || 0,
        currentAmount: Number(newGoal.currentAmount) || 0,
        targetDate: newGoal.targetDate
      };

      const createdGoal = await goalsAPI.createGoal(goalData);
      
      setGoals(prev => [...prev, createdGoal]);
      setNewGoal(INITIAL_GOAL_STATE);
      setIsAddingGoal(false);

      toast({
        title: 'Goal Added',
        description: `${createdGoal.name} has been added to your savings goals`,
        status: 'success',
        duration: 3000,
        isClosable: true,
      });
    } catch (error) {
      console.error('Error creating goal:', error);
      toast({
        title: 'Error Adding Goal',
        description: 'Failed to add your goal. Please try again.',
        status: 'error',
        duration: 5000,
        isClosable: true,
      });
    } finally {
      setLoading(false);
    }
  }, [newGoal, toast]);

  // Delete goal
  const deleteGoal = useCallback(async (goalId) => {
    try {
      setLoading(true);
      await goalsAPI.deleteGoal(goalId);
      setGoals(prev => prev.filter(goal => goal.id !== goalId));
      
      toast({
        title: 'Goal Deleted',
        description: 'Goal has been successfully deleted',
        status: 'success',
        duration: 3000,
        isClosable: true,
      });
    } catch (error) {
      console.error('Error deleting goal:', error);
      toast({
        title: 'Error Deleting Goal',
        description: 'Failed to delete the goal. Please try again.',
        status: 'error',
        duration: 5000,
        isClosable: true,
      });
    } finally {
      setLoading(false);
    }
  }, [toast]);

  // Update goal progress - now supports both adding amount and setting absolute value
  const updateGoalProgress = useCallback(async (goalId, newAmount, isAdditive = false) => {
    try {
      setLoading(true);
      
      // If isAdditive is true, add to current amount, otherwise set absolute value
      const currentGoal = goals.find(goal => goal.id === goalId);
      if (!currentGoal) {
        throw new Error('Goal not found');
      }

      const finalAmount = isAdditive 
        ? currentGoal.currentAmount + newAmount 
        : newAmount;

      await goalsAPI.updateGoalProgress(goalId, finalAmount);
      
      setGoals(prev => prev.map(goal => 
        goal.id === goalId 
          ? { ...goal, currentAmount: finalAmount }
          : goal
      ));

      toast({
        title: 'Progress Updated',
        description: 'Goal progress has been updated successfully',
        status: 'success',
        duration: 3000,
        isClosable: true,
      });
    } catch (error) {
      console.error('Error updating goal progress:', error);
      toast({
        title: 'Error Updating Progress',
        description: 'Failed to update goal progress. Please try again.',
        status: 'error',
        duration: 5000,
        isClosable: true,
      });
      throw error; // Re-throw to handle in component
    } finally {
      setLoading(false);
    }
  }, [goals, toast]);

  return {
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
  };
};