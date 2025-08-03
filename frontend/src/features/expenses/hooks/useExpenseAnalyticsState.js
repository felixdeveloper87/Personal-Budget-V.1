import { useState, useEffect } from 'react';

export function useExpenseAnalyticsState(isOpen, onRefresh) {
  const [selectedPeriod, setSelectedPeriod] = useState('6months');
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [chartReady, setChartReady] = useState(false);

  // Kick off chart readiness when modal opens or period changes
  useEffect(() => {
    if (isOpen) {
      setChartReady(false);
      const t = setTimeout(() => {
        window.dispatchEvent(new Event('resize'));
        setChartReady(true);
      }, 100);
      return () => clearTimeout(t);
    } else {
      setChartReady(false);
    }
  }, [isOpen, selectedPeriod]);

  // Manual refresh
  const handleRefresh = async () => {
    if (onRefresh) {
      setIsRefreshing(true);
      await onRefresh();
      setTimeout(() => setIsRefreshing(false), 500);
    }
  };

  return {
    selectedPeriod,
    setSelectedPeriod,
    isRefreshing,
    chartReady,
    handleRefresh
  };
}