import { useMemo } from 'react';
import { 
  calculateGoalProgress,
  calculateRemainingAmount,
  calculateMonthsToTarget,
  calculateRequiredMonthly,
  calculateFutureValue
} from '../utils/goalCalculations';
import { GOAL_COLORS } from '../utils/constants';

export const useSavingsCalculations = (goals, monthlyIncome, monthlyExpenses, investmentReturn) => {
  // Calculate available monthly savings
  const availableMonthlySavings = useMemo(() => {
    return Math.max(0, monthlyIncome - monthlyExpenses);
  }, [monthlyIncome, monthlyExpenses]);

  // Total monthly contributions (estimated based on goals)
  const totalMonthlyContributions = useMemo(() => {
    return goals.reduce((sum, goal) => {
      const remaining = calculateRemainingAmount(goal.currentAmount, goal.targetAmount);
      const monthsToTarget = calculateMonthsToTarget(goal.targetDate);
      const requiredMonthly = calculateRequiredMonthly(remaining, monthsToTarget);
      return sum + requiredMonthly;
    }, 0);
  }, [goals]);

  // Goal analytics
  const goalAnalytics = useMemo(() => {
    return goals.map((goal, idx) => {
      const progress = calculateGoalProgress(goal.currentAmount, goal.targetAmount);
      const remaining = calculateRemainingAmount(goal.currentAmount, goal.targetAmount);
      const monthsToTarget = calculateMonthsToTarget(goal.targetDate);
      const requiredMonthly = calculateRequiredMonthly(remaining, monthsToTarget);
      const projectedCompletion = requiredMonthly > 0 ? Math.ceil(remaining / requiredMonthly) : Infinity;
      const futureValue = calculateFutureValue(
        Number(goal.currentAmount),
        requiredMonthly,
        monthsToTarget,
        investmentReturn
      );

      return {
        ...goal,
        progress: Math.min(100, progress),
        remaining,
        monthsToTarget,
        requiredMonthly,
        projectedCompletion,
        futureValue,
        onTrack: progress >= 50 || monthsToTarget > 6,
        color: GOAL_COLORS[idx % GOAL_COLORS.length]
      };
    });
  }, [goals, investmentReturn]);

  return {
    availableMonthlySavings,
    totalMonthlyContributions,
    goalAnalytics
  };
};