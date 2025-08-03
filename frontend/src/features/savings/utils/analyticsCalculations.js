import { addMonths, format } from 'date-fns';

export const calculateCompoundGrowthProjection = (
  currentBalance,
  monthlyAmount,
  annualReturn,
  timeHorizonYears
) => {
  const months = timeHorizonYears * 12;
  const monthlyRate = annualReturn / 100 / 12;
  const data = [];

  for (let i = 0; i <= months; i++) {
    const date = addMonths(new Date(), i);
    const totalContributed = monthlyAmount * i;
    let compoundValue;

    if (i === 0) {
      compoundValue = currentBalance;
    } else if (monthlyRate === 0) {
      compoundValue = currentBalance + monthlyAmount * i;
    } else {
      compoundValue =
        currentBalance * Math.pow(1 + monthlyRate, i) +
        monthlyAmount * ((Math.pow(1 + monthlyRate, i) - 1) / monthlyRate);
    }

    data.push({
      month: format(date, 'MMM yyyy'),
      year: Math.floor(i / 12),
      totalContributed: Math.round(totalContributed + currentBalance),
      compoundValue: Math.round(compoundValue),
      interestEarned: Math.round(compoundValue - totalContributed - currentBalance),
      monthIndex: i
    });
  }

  return data;
};

export const calculateScenarioComparison = (
  currentBalance,
  monthlyIncome,
  timeHorizonYears,
  scenarios
) => {
  return scenarios.map(scenario => {
    const monthlyAmount = monthlyIncome * (scenario.rate / 100);
    const months = timeHorizonYears * 12;
    const monthlyRate = scenario.return / 100 / 12;
    
    let futureValue;
    if (monthlyRate === 0) {
      futureValue = currentBalance + monthlyAmount * months;
    } else {
      futureValue =
        currentBalance * Math.pow(1 + monthlyRate, months) +
        monthlyAmount * ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate);
    }
    
    const totalContributed = monthlyAmount * months + currentBalance;
    const interestEarned = futureValue - totalContributed;

    return {
      ...scenario,
      monthlyAmount,
      futureValue,
      totalContributed,
      interestEarned
    };
  });
};

export const calculateRuleOf72 = (annualReturn) => {
  return annualReturn > 0 ? 72 / annualReturn : Infinity;
};

export const calculateRecommendedMonthlySavings = (monthlyIncome, savingsRate) => {
  return monthlyIncome * (savingsRate / 100);
};

export const calculateAvailableMonthlySavings = (monthlyIncome, monthlyExpenses) => {
  return Math.max(0, monthlyIncome - monthlyExpenses);
};