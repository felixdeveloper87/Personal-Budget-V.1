import { differenceInMonths, parseISO, isValid } from 'date-fns';

export const calculateGoalProgress = (currentAmount, targetAmount) => {
  const current = Number(currentAmount) || 0;
  const target = Number(targetAmount) || 1;
  return Math.min(100, (current / target) * 100);
};

export const calculateRemainingAmount = (currentAmount, targetAmount) => {
  return Math.max(0, Number(targetAmount) - Number(currentAmount));
};

export const calculateMonthsToTarget = (targetDate) => {
  const today = new Date();
  try {
    const parsedTarget = parseISO(targetDate);
    if (isValid(parsedTarget)) {
      return differenceInMonths(parsedTarget, today);
    }
  } catch {
    return 12; // Default to 12 months if date parsing fails
  }
  return 12;
};

export const calculateRequiredMonthly = (remaining, monthsToTarget) => {
  return monthsToTarget > 0 ? remaining / monthsToTarget : remaining;
};

export const calculateFutureValue = (currentAmount, monthlyContribution, monthsToTarget, annualReturn) => {
  const monthlyRate = annualReturn / 100 / 12;
  
  if (monthlyRate === 0) {
    return currentAmount + monthlyContribution * monthsToTarget;
  }
  
  return currentAmount * Math.pow(1 + monthlyRate, monthsToTarget) +
         monthlyContribution * ((Math.pow(1 + monthlyRate, monthsToTarget) - 1) / monthlyRate);
};

export const calculateCompoundGrowth = (principal, monthlyContribution, months, annualReturn) => {
  const monthlyRate = annualReturn / 100 / 12;
  
  if (monthlyRate === 0) {
    return principal + monthlyContribution * months;
  }
  
  return principal * Math.pow(1 + monthlyRate, months) +
         monthlyContribution * ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate);
};