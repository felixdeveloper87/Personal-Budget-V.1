export const DEFAULT_SAVINGS_RATE = 20;
export const DEFAULT_INVESTMENT_RETURN = 7;
export const DEFAULT_TIME_HORIZON = 10;

export const SAVINGS_RATE_RANGE = { min: 5, max: 50, step: 1 };
export const INVESTMENT_RETURN_RANGE = { min: 0, max: 15, step: 0.5 };
export const TIME_HORIZON_RANGE = { min: 1, max: 30, step: 1 };

export const SCENARIO_PRESETS = [
  { rate: 10, return: 5, label: "Conservative", color: "blue" },
  { rate: 20, return: 7, label: "Moderate", color: "purple" },
  { rate: 30, return: 9, label: "Aggressive", color: "green" },
  { rate: 15, return: 12, label: "High Risk", color: "orange" }
];

export const INSIGHTS_DATA = [
  {
    icon: "FiTrendingUp",
    title: "Compound Interest Power",
    color: "green",
    description: "Starting early gives compound interest more time to work its magic."
  },
  {
    icon: "FiDollarSign", 
    title: "Savings Rate Impact",
    color: "blue",
    description: "Increasing your savings rate from 10% to 20% can more than double your wealth over time."
  },
  {
    icon: "FiPieChart",
    title: "Investment Strategy", 
    color: "purple",
    description: "For long-term savings, consider low-cost index funds. They typically return 7-10% annually."
  },
  {
    icon: "FiActivity",
    title: "Automation Benefits",
    color: "orange", 
    description: "Automate your savings to remove the temptation to spend."
  }
];

export const PRO_TIPS = [
  "Start immediately: Time in market beats timing the market",
  "Increase gradually: Boost savings rate by 1% each year", 
  "Use tax-advantaged accounts: 401(k), IRA, HSA for better returns",
  "Reinvest dividends: Let compound interest work on all earnings",
  "Stay consistent: Regular contributions beat large sporadic ones"
];