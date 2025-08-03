import { useMemo } from 'react';
import { parseISO, format, startOfMonth, endOfMonth, eachMonthOfInterval, subMonths } from 'date-fns';
import { enUS } from 'date-fns/locale';
import { COLORS } from '../utils/constants';

export function useExpenseAnalyticsCalculations(expenses, selectedPeriod) {
  // Filter expenses by period
  const filteredExpenses = useMemo(() => {
    const now = new Date();
    let startDate;

    switch (selectedPeriod) {
      case '1month':
        startDate = subMonths(now, 1);
        break;
      case '3months':
        startDate = subMonths(now, 3);
        break;
      case '6months':
        startDate = subMonths(now, 6);
        break;
      case '1year':
        startDate = subMonths(now, 12);
        break;
      default:
        startDate = subMonths(now, 6);
    }

    return expenses.filter(expense => {
      try {
        const expenseDate = parseISO(expense.date);
        return expenseDate >= startDate;
      } catch {
        return false;
      }
    });
  }, [expenses, selectedPeriod]);

  // Timeline data
  const timelineData = useMemo(() => {
    const now = new Date();
    const monthsInterval = selectedPeriod === '1year' ? 12 : 6;
    const months = eachMonthOfInterval({
      start: subMonths(now, monthsInterval),
      end: now
    });

    return months.map(month => {
      const monthExpenses = filteredExpenses.filter(expense => {
        const expenseDate = parseISO(expense.date);
        return expenseDate >= startOfMonth(month) && expenseDate <= endOfMonth(month);
      });

      const total = monthExpenses.reduce((sum, expense) => sum + parseFloat(expense.amount || 0), 0);
      const count = monthExpenses.length;

      return {
        month: format(month, 'MMM yyyy', { locale: enUS }),
        total,
        count,
        average: count > 0 ? total / count : 0
      };
    });
  }, [filteredExpenses, selectedPeriod]);

  // Category breakdown
  const categoryData = useMemo(() => {
    const categories = {};
    filteredExpenses.forEach(expense => {
      const category = expense.category || 'Others';
      if (!categories[category]) {
        categories[category] = { total: 0, count: 0 };
      }
      categories[category].total += parseFloat(expense.amount || 0);
      categories[category].count += 1;
    });

    const totalSum = filteredExpenses.reduce((sum, exp) => sum + parseFloat(exp.amount || 0), 0) || 1;

    return Object.entries(categories)
      .map(([name, data], index) => ({
        name,
        value: data.total,
        count: data.count,
        color: COLORS[index % COLORS.length],
        percentage: (data.total / totalSum) * 100
      }))
      .sort((a, b) => b.value - a.value);
  }, [filteredExpenses]);

  // Stats
  const stats = useMemo(() => {
    const total = filteredExpenses.reduce((sum, expense) => sum + parseFloat(expense.amount || 0), 0);
    const count = filteredExpenses.length;
    const average = count > 0 ? total / count : 0;

    const now = new Date();
    const periodMonths = selectedPeriod === '1year' ? 12 : 6;
    const previousStart = subMonths(now, periodMonths * 2);
    const previousEnd = subMonths(now, periodMonths);

    const previousPeriodExpenses = expenses.filter(expense => {
      try {
        const expenseDate = parseISO(expense.date);
        return expenseDate >= previousStart && expenseDate <= previousEnd;
      } catch {
        return false;
      }
    });

    const previousTotal = previousPeriodExpenses.reduce((sum, expense) => sum + parseFloat(expense.amount || 0), 0);
    const growth = previousTotal > 0 ? ((total - previousTotal) / previousTotal) * 100 : 0;

    return { total, count, average, growth };
  }, [filteredExpenses, expenses, selectedPeriod]);

  // Daily (last 30d)
  const dailyData = useMemo(() => {
    const thirtyDaysAgo = subMonths(new Date(), 1);
    const grouped = filteredExpenses
      .filter(expense => {
        const expenseDate = parseISO(expense.date);
        return expenseDate >= thirtyDaysAgo;
      })
      .reduce((acc, expense) => {
        const date = format(parseISO(expense.date), 'MM/dd');
        if (!acc[date]) acc[date] = 0;
        acc[date] += parseFloat(expense.amount || 0);
        return acc;
      }, {});

    return Object.entries(grouped)
      .map(([date, amount]) => ({ date, amount }))
      .sort((a, b) => {
        const [ma, da] = a.date.split('/').map(Number);
        const [mb, db] = b.date.split('/').map(Number);
        const daObj = new Date(new Date().getFullYear(), ma - 1, da);
        const dbObj = new Date(new Date().getFullYear(), mb - 1, db);
        return daObj - dbObj;
      });
  }, [filteredExpenses]);

  return {
    filteredExpenses,
    timelineData,
    categoryData,
    stats,
    dailyData
  };
}