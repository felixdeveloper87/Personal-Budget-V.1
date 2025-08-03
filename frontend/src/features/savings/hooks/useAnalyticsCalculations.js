import { useMemo } from 'react';
import { 
  calculateCompoundGrowthProjection,
  calculateScenarioComparison,
  calculateRecommendedMonthlySavings,
  calculateAvailableMonthlySavings,
  calculateRuleOf72
} from '../utils/analyticsCalculations';
import { SCENARIO_PRESETS } from '../utils/analyticsConstants';

export const useAnalyticsCalculations = ({
  currentBalance,
  monthlyIncome,
  monthlyExpenses,
  savingsRate,
  investmentReturn,
  timeHorizon
}) => {
  // Calculate available monthly savings
  const availableMonthlySavings = useMemo(() => {
    return calculateAvailableMonthlySavings(monthlyIncome, monthlyExpenses);
  }, [monthlyIncome, monthlyExpenses]);

  // Calculate recommended monthly savings
  const recommendedMonthlySavings = useMemo(() => {
    return calculateRecommendedMonthlySavings(monthlyIncome, savingsRate);
  }, [monthlyIncome, savingsRate]);

  // Generate compound growth projection
  const growthProjection = useMemo(() => {
    return calculateCompoundGrowthProjection(
      currentBalance,
      recommendedMonthlySavings,
      investmentReturn,
      timeHorizon
    );
  }, [currentBalance, recommendedMonthlySavings, investmentReturn, timeHorizon]);

  // Calculate key metrics from final point
  const finalMetrics = useMemo(() => {
    const finalPoint = growthProjection[growthProjection.length - 1] || {};
    const finalValue = finalPoint.compoundValue || 0;
    const totalContributed = finalPoint.totalContributed || 0;
    const totalInterest = finalValue - totalContributed;

    return {
      finalValue,
      totalContributed,
      totalInterest
    };
  }, [growthProjection]);

  // Calculate scenario comparisons
  const scenarioComparisons = useMemo(() => {
    return calculateScenarioComparison(
      currentBalance,
      monthlyIncome,
      timeHorizon,
      SCENARIO_PRESETS
    );
  }, [currentBalance, monthlyIncome, timeHorizon]);

  // Calculate rule of 72
  const doublingYears = useMemo(() => {
    return calculateRuleOf72(investmentReturn);
  }, [investmentReturn]);

  // Check if savings goal exceeds available income
  const exceedsAvailable = useMemo(() => {
    return recommendedMonthlySavings > availableMonthlySavings;
  }, [recommendedMonthlySavings, availableMonthlySavings]);

  return {
    availableMonthlySavings,
    recommendedMonthlySavings,
    growthProjection,
    finalMetrics,
    scenarioComparisons,
    doublingYears,
    exceedsAvailable
  };
};