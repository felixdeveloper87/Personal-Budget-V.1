import { useState, useEffect, useCallback } from 'react';
import { useToast } from '@chakra-ui/react';
import { useAuth } from '../context/AuthContext';
import { goalsAPI } from '../services/goalsAPI';

export const useSavingsGoals = () => {
  const { user, token } = useAuth();
  const [goals, setGoals] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const toast = useToast();

  // Demo data fallback
  const demoGoals = [
    {
      id: 'demo-1',
      name: 'Emergency Fund',
      targetAmount: 10000,
      currentAmount: 2500,
      targetDate: '2024-12-31',
      category: 'Emergency',
      priority: 'High',
      monthlyContribution: 500,
      description: 'Emergency fund for unexpected expenses',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: 'demo-2',
      name: 'Vacation Trip',
      targetAmount: 5000,
      currentAmount: 1200,
      targetDate: '2024-08-15',
      category: 'Travel',
      priority: 'Medium',
      monthlyContribution: 300,
      description: 'Summer vacation to Europe',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
  ];

  // Load goals from backend
  const loadGoals = useCallback(async () => {
    if (!token) {
      setGoals([]);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const fetchedGoals = await goalsAPI.fetchGoals(token);
      setGoals(fetchedGoals);
    } catch (err) {
      setError('Failed to load savings goals');
      console.error('Error loading goals:', err);
      
      // Use demo data as fallback
      setGoals(demoGoals);
      
      toast({
        title: 'Connection Issue',
        description: 'Using demo data. Please check your connection.',
        status: 'warning',
        duration: 3000,
        isClosable: true,
      });
    } finally {
      setLoading(false);
    }
  }, [token, toast]);

  // Create new goal
  const createGoal = useCallback(async (goalData) => {
    if (!token) {
      toast({
        title: 'Authentication Required',
        description: 'Please log in to save goals',
        status: 'error',
        duration: 3000,
        isClosable: true,
      });
      return null;
    }

    setLoading(true);

    try {
      const newGoal = await goalsAPI.createGoal(goalData, token);
      setGoals(prev => [...prev, newGoal]);
      
      toast({
        title: 'Goal Created',
        description: `${goalData.name} has been saved successfully`,
        status: 'success',
        duration: 3000,
        isClosable: true,
      });
      
      return newGoal;
    } catch (err) {
      toast({
        title: 'Error',
        description: 'Failed to create goal. Please try again.',
        status: 'error',
        duration: 3000,
        isClosable: true,
      });
      return null;
    } finally {
      setLoading(false);
    }
  }, [token, toast]);

  // Update existing goal
  const updateGoal = useCallback(async (goalId, goalData) => {
    if (!token) return null;

    setLoading(true);

    try {
      const updatedGoal = await goalsAPI.updateGoal(goalId, goalData, token);
      setGoals(prev => prev.map(goal => 
        goal.id === goalId ? updatedGoal : goal
      ));
      
      toast({
        title: 'Goal Updated',
        description: 'Goal has been updated successfully',
        status: 'success',
        duration: 3000,
        isClosable: true,
      });
      
      return updatedGoal;
    } catch (err) {
      toast({
        title: 'Error',
        description: 'Failed to update goal. Please try again.',
        status: 'error',
        duration: 3000,
        isClosable: true,
      });
      return null;
    } finally {
      setLoading(false);
    }
  }, [token, toast]);

  // Delete goal
  const deleteGoal = useCallback(async (goalId) => {
    if (!token) return false;

    setLoading(true);

    try {
      await goalsAPI.deleteGoal(goalId, token);
      const deletedGoal = goals.find(goal => goal.id === goalId);
      
      setGoals(prev => prev.filter(goal => goal.id !== goalId));
      
      toast({
        title: 'Goal Deleted',
        description: `${deletedGoal?.name || 'Goal'} has been removed`,
        status: 'info',
        duration: 3000,
        isClosable: true,
      });
      
      return true;
    } catch (err) {
      toast({
        title: 'Error',
        description: 'Failed to delete goal. Please try again.',
        status: 'error',
        duration: 3000,
        isClosable: true,
      });
      return false;
    } finally {
      setLoading(false);
    }
  }, [token, goals, toast]);

  // Update goal progress
  const updateGoalProgress = useCallback(async (goalId, currentAmount) => {
    if (!token) return false;

    try {
      await goalsAPI.updateGoalProgress(goalId, currentAmount, token);
      setGoals(prev => prev.map(goal => 
        goal.id === goalId ? { ...goal, currentAmount } : goal
      ));
      return true;
    } catch (err) {
      toast({
        title: 'Error',
        description: 'Failed to update progress',
        status: 'error',
        duration: 2000,
        isClosable: true,
      });
      return false;
    }
  }, [token, toast]);

  // Add contribution to goal
  const addContribution = useCallback(async (goalId, amount, description = '') => {
    if (!token) return false;

    try {
      const contributionData = {
        amount,
        description,
        date: new Date().toISOString(),
      };
      
      await goalsAPI.addContribution(goalId, contributionData, token);
      
      // Update the goal's current amount
      setGoals(prev => prev.map(goal => 
        goal.id === goalId 
          ? { ...goal, currentAmount: (goal.currentAmount || 0) + amount }
          : goal
      ));
      
      toast({
        title: 'Contribution Added',
        description: `$${amount} added to your goal`,
        status: 'success',
        duration: 3000,
        isClosable: true,
      });
      
      return true;
    } catch (err) {
      toast({
        title: 'Error',
        description: 'Failed to add contribution',
        status: 'error',
        duration: 3000,
        isClosable: true,
      });
      return false;
    }
  }, [token, toast]);

  // Load goals when user/token changes
  useEffect(() => {
    if (user && token) {
      loadGoals();
    } else {
      setGoals([]);
    }
  }, [user, token, loadGoals]);

  return {
    goals,
    loading,
    error,
    loadGoals,
    createGoal,
    updateGoal,
    deleteGoal,
    updateGoalProgress,
    addContribution,
  };
};

export default useSavingsGoals;