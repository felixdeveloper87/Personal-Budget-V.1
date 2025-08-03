export const GOAL_COLORS = ['purple', 'blue', 'green', 'orange', 'pink', 'teal', 'cyan', 'red'];

export const DEFAULT_SAVINGS_RATE = 20;
export const DEFAULT_INVESTMENT_RETURN = 7;

export const INITIAL_GOAL_STATE = {
  name: '',
  description: '',
  targetAmount: 1000,
  currentAmount: 0,
  targetDate: '',
};

export const SAVINGS_SCENARIOS = [
  { label: 'Conservative', rate: 5, color: 'blue' },
  { label: 'Moderate', rate: 7, color: 'green' },
  { label: 'Aggressive', rate: 10, color: 'orange' },
];

export const GOAL_CATEGORIES = [
  { value: 'emergency', label: 'Emergency Fund', color: 'red' },
  { value: 'vacation', label: 'Vacation', color: 'blue' },
  { value: 'car', label: 'Car/Vehicle', color: 'green' },
  { value: 'house', label: 'House/Property', color: 'purple' },
  { value: 'education', label: 'Education', color: 'orange' },
  { value: 'retirement', label: 'Retirement', color: 'teal' },
  { value: 'investment', label: 'Investment', color: 'cyan' },
  { value: 'wedding', label: 'Wedding', color: 'pink' },
  { value: 'health', label: 'Health/Medical', color: 'red' },
  { value: 'technology', label: 'Technology', color: 'gray' },
  { value: 'other', label: 'Other', color: 'gray' }
];