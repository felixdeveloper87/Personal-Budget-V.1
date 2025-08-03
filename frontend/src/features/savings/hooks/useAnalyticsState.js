import { useState, useEffect } from 'react';
import { useToast } from '@chakra-ui/react';
import {
  DEFAULT_SAVINGS_RATE,
  DEFAULT_INVESTMENT_RETURN,
  DEFAULT_TIME_HORIZON
} from '../utils/analyticsConstants';

export const useAnalyticsState = (isOpen) => {
  const [savingsRate, setSavingsRate] = useState(DEFAULT_SAVINGS_RATE);
  const [investmentReturn, setInvestmentReturn] = useState(DEFAULT_INVESTMENT_RETURN);
  const [timeHorizon, setTimeHorizon] = useState(DEFAULT_TIME_HORIZON);
  const [chartReady, setChartReady] = useState(false);
  const toast = useToast();

  // Stabilize chart rendering when modal opens or inputs change
  useEffect(() => {
    if (isOpen) {
      setChartReady(false);
      const timer = setTimeout(() => {
        window.dispatchEvent(new Event('resize'));
        setChartReady(true);
      }, 100);
      return () => clearTimeout(timer);
    } else {
      setChartReady(false);
    }
  }, [isOpen, savingsRate, investmentReturn, timeHorizon]);

  const refreshData = () => {
    setSavingsRate(DEFAULT_SAVINGS_RATE);
    setInvestmentReturn(DEFAULT_INVESTMENT_RETURN);
    setTimeHorizon(DEFAULT_TIME_HORIZON);

    toast({
      title: 'Data Refreshed',
      description: 'Savings analytics have been reset to default values',
      status: 'info',
      duration: 2000,
      isClosable: true,
    });
  };

  return {
    savingsRate,
    setSavingsRate,
    investmentReturn,
    setInvestmentReturn,
    timeHorizon,
    setTimeHorizon,
    chartReady,
    refreshData
  };
};