// import React, { useState, useMemo, useEffect } from 'react';
// import {
//   Modal, ModalOverlay, ModalContent, ModalHeader, ModalBody, ModalCloseButton,
//   Box, VStack, HStack, Text, Select, Grid, Stat, StatLabel, StatNumber,
//   StatHelpText, StatArrow, Badge, Divider, useColorModeValue, Icon,
//   Tabs, TabList, TabPanels, Tab, TabPanel, Progress, Flex, Alert, AlertIcon, IconButton
// } from '@chakra-ui/react';
// import {
//   LineChart, Line, AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
//   XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
//   ComposedChart
// } from 'recharts';
// import { FiTrendingDown, FiDollarSign, FiAlertTriangle, FiActivity, FiPieChart, FiRefreshCw } from 'react-icons/fi';
// import { format, parseISO, startOfMonth, endOfMonth, eachMonthOfInterval, subMonths } from 'date-fns';
// import { enUS } from 'date-fns/locale';

// const EXPENSE_COLORS = ['#EF4444', '#F59E0B', '#8B5CF6', '#3B82F6', '#10B981', '#06B6D4', '#F97316', '#EC4899'];

// export default function ExpenseAnalyticsModal({ isOpen, onClose, expenses = [], onRefresh }) {
//   const [selectedPeriod, setSelectedPeriod] = useState('6months');
//   const [isRefreshing, setIsRefreshing] = useState(false);
//   const [chartReady, setChartReady] = useState(false);

//   const bgColor = useColorModeValue('white', 'gray.800');
//   const borderColor = useColorModeValue('gray.200', 'gray.600');
//   const categoryBgColor = useColorModeValue('gray.50', 'gray.700');

//   useEffect(() => {
//     if (isOpen) {
//       setChartReady(false);
//       const t = setTimeout(() => {
//         window.dispatchEvent(new Event('resize'));
//         setChartReady(true);
//       }, 100);
//       return () => clearTimeout(t);
//     } else {
//       setChartReady(false);
//     }
//   }, [isOpen, selectedPeriod]);

//   const handleRefresh = async () => {
//     if (onRefresh) {
//       setIsRefreshing(true);
//       await onRefresh();
//       setTimeout(() => setIsRefreshing(false), 500);
//     }
//   };

//   const filteredExpenses = useMemo(() => {
//     const now = new Date();
//     let startDate;

//     switch (selectedPeriod) {
//       case '1month':
//         startDate = subMonths(now, 1);
//         break;
//       case '3months':
//         startDate = subMonths(now, 3);
//         break;
//       case '6months':
//         startDate = subMonths(now, 6);
//         break;
//       case '1year':
//         startDate = subMonths(now, 12);
//         break;
//       default:
//         startDate = subMonths(now, 6);
//     }

//     return expenses.filter(expense => {
//       try {
//         const expenseDate = parseISO(expense.date);
//         return expenseDate >= startDate;
//       } catch {
//         return false;
//       }
//     });
//   }, [expenses, selectedPeriod]);

//   const timelineData = useMemo(() => {
//     const now = new Date();
//     const monthsInterval = selectedPeriod === '1year' ? 12 : 6;
//     const months = eachMonthOfInterval({
//       start: subMonths(now, monthsInterval),
//       end: now
//     });

//     return months.map(month => {
//       const monthExpenses = filteredExpenses.filter(expense => {
//         const expenseDate = parseISO(expense.date);
//         return expenseDate >= startOfMonth(month) && expenseDate <= endOfMonth(month);
//       });

//       const total = monthExpenses.reduce((sum, expense) => sum + parseFloat(expense.amount || 0), 0);
//       const count = monthExpenses.length;

//       return {
//         month: format(month, 'MMM yyyy', { locale: enUS }),
//         total,
//         count,
//         average: count > 0 ? total / count : 0
//       };
//     });
//   }, [filteredExpenses, selectedPeriod]);

//   const categoryData = useMemo(() => {
//     const categories = {};
//     filteredExpenses.forEach(expense => {
//       const category = expense.category || 'Others';
//       if (!categories[category]) {
//         categories[category] = { total: 0, count: 0 };
//       }
//       categories[category].total += parseFloat(expense.amount || 0);
//       categories[category].count += 1;
//     });

//     const totalExpensesSum = filteredExpenses.reduce((sum, exp) => sum + parseFloat(exp.amount || 0), 0) || 1;

//     return Object.entries(categories)
//       .map(([name, data], index) => ({
//         name,
//         value: data.total,
//         count: data.count,
//         color: EXPENSE_COLORS[index % EXPENSE_COLORS.length],
//         percentage: (data.total / totalExpensesSum) * 100
//       }))
//       .sort((a, b) => b.value - a.value);
//   }, [filteredExpenses]);

//   const stats = useMemo(() => {
//     const total = filteredExpenses.reduce((sum, expense) => sum + parseFloat(expense.amount || 0), 0);
//     const count = filteredExpenses.length;
//     const average = count > 0 ? total / count : 0;

//     const now = new Date();
//     const periodMonths = selectedPeriod === '1year' ? 12 : 6;
//     const previousStart = subMonths(now, periodMonths * 2);
//     const previousEnd = subMonths(now, periodMonths);

//     const previousPeriodExpenses = expenses.filter(expense => {
//       const expenseDate = parseISO(expense.date);
//       return expenseDate >= previousStart && expenseDate <= previousEnd;
//     });

//     const previousTotal = previousPeriodExpenses.reduce((sum, expense) => sum + parseFloat(expense.amount || 0), 0);
//     const growth = previousTotal > 0 ? ((total - previousTotal) / previousTotal) * 100 : 0;

//     const maxExpense = filteredExpenses.reduce((max, expense) =>
//       parseFloat(expense.amount || 0) > parseFloat(max.amount || 0) ? expense : max,
//       { amount: 0, category: 'N/A' }
//     );

//     return { total, count, average, growth, maxExpense };
//   }, [filteredExpenses, expenses, selectedPeriod]);

//   const dailyData = useMemo(() => {
//     const thirtyDaysAgo = subMonths(new Date(), 1);
//     const last30Days = filteredExpenses
//       .filter(expense => {
//         const expenseDate = parseISO(expense.date);
//         return expenseDate >= thirtyDaysAgo;
//       })
//       .reduce((acc, expense) => {
//         const date = format(parseISO(expense.date), 'MM/dd');
//         if (!acc[date]) acc[date] = 0;
//         acc[date] += parseFloat(expense.amount || 0);
//         return acc;
//       }, {});

//     return Object.entries(last30Days)
//       .map(([date, amount]) => ({ date, amount }))
//       .sort((a, b) => {
//         const [ma, da] = a.date.split('/').map(Number);
//         const [mb, db] = b.date.split('/').map(Number);
//         const daObj = new Date(new Date().getFullYear(), ma - 1, da);
//         const dbObj = new Date(new Date().getFullYear(), mb - 1, db);
//         return daObj.getTime() - dbObj.getTime();
//       });
//   }, [filteredExpenses]);

//   const spendingPatterns = useMemo(() => {
//     const weekdaySpending = { 0: 0, 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0 };
//     const weekdayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

//     filteredExpenses.forEach(expense => {
//       const day = parseISO(expense.date).getDay();
//       weekdaySpending[day] += parseFloat(expense.amount || 0);
//     });

//     return Object.entries(weekdaySpending).map(([day, amount]) => ({
//       day: weekdayNames[parseInt(day, 10)],
//       amount
//     }));
//   }, [filteredExpenses]);

//   const insights = useMemo(() => {
//     const alerts = [];

//     if (stats.growth > 20) {
//       alerts.push({
//         type: 'warning',
//         title: 'High Spending',
//         message: `Your expenses increased ${stats.growth.toFixed(1)}% compared to the previous period.`
//       });
//     }

//     if (categoryData.length > 0 && categoryData[0].percentage > 50) {
//       alerts.push({
//         type: 'info',
//         title: 'Spending Concentration',
//         message: `${categoryData[0].name} represents ${categoryData[0].percentage.toFixed(1)}% of your expenses.`
//       });
//     }

//     if (stats.maxExpense.amount && parseFloat(stats.maxExpense.amount) > stats.average * 3) {
//       alerts.push({
//         type: 'warning',
//         title: 'Unusual Expense',
//         message: `You had an expense of $${parseFloat(stats.maxExpense.amount).toFixed(2)} that is much above average.`
//       });
//     }

//     return alerts;
//   }, [stats, categoryData]);

//   return (
//     <Modal isOpen={isOpen} onClose={onClose} size="6xl">
//       <ModalOverlay bg="blackAlpha.600" backdropFilter="blur(10px)" />
//       <ModalContent bg={bgColor} maxH="90vh" overflowY="auto">
//         <ModalHeader>
//           <HStack spacing={3} justify="space-between">
//             <HStack spacing={3}>
//               <Icon as={FiPieChart} color="red.500" boxSize={6} />
//               <Text>Expense Analysis</Text>
//               <Badge colorScheme="red" variant="subtle">
//                 {filteredExpenses.length} expenses
//               </Badge>
//             </HStack>
//             <IconButton
//               icon={<FiRefreshCw />}
//               aria-label="Refresh data"
//               mr={5}
//               size="sm"
//               variant="ghost"
//               colorScheme="red"
//               onClick={handleRefresh}
//               isLoading={isRefreshing}
//               _hover={{ bg: 'red.50' }}
//             />
//           </HStack>
//         </ModalHeader>
//         <ModalCloseButton />

//         <ModalBody pb={6}>
//           <VStack spacing={6} align="stretch">
//             {insights.length > 0 && (
//               <VStack spacing={3} align="stretch">
//                 {insights.map((insight, index) => (
//                   <Alert key={index} status={insight.type} borderRadius="lg">
//                     <AlertIcon />
//                     <Box>
//                       <Text fontWeight="bold">{insight.title}</Text>
//                       <Text fontSize="sm">{insight.message}</Text>
//                     </Box>
//                   </Alert>
//                 ))}
//               </VStack>
//             )}

//             <HStack spacing={4} wrap="wrap">
//               <Box>
//                 <Text fontSize="sm" mb={1} fontWeight="medium">Period:</Text>
//                 <Select value={selectedPeriod} onChange={(e) => setSelectedPeriod(e.target.value)} w="200px">
//                   <option value="1month">Last month</option>
//                   <option value="3months">Last 3 months</option>
//                   <option value="6months">Last 6 months</option>
//                   <option value="1year">Last year</option>
//                 </Select>
//               </Box>
//             </HStack>

//             <Grid templateColumns={{ base: "1fr", md: "repeat(4, 1fr)" }} gap={6}>
//               <Stat
//                 p={4}
//                 bg="red.50"
//                 borderRadius="xl"
//                 border="1px solid"
//                 borderColor="red.200"
//               >
//                 <StatLabel color="red.600">
//                   <HStack>
//                     <Icon as={FiDollarSign} />
//                     <Text>Total Expenses</Text>
//                   </HStack>
//                 </StatLabel>
//                 <StatNumber color="red.700">
//                   ${stats.total.toLocaleString('en-US', { minimumFractionDigits: 2 })}
//                 </StatNumber>
//                 <StatHelpText>
//                   <StatArrow type={stats.growth >= 0 ? 'increase' : 'decrease'} />
//                   {Math.abs(stats.growth).toFixed(1)}% vs previous period
//                 </StatHelpText>
//               </Stat>

//               <Stat
//                 p={4}
//                 bg="orange.50"
//                 borderRadius="xl"
//                 border="1px solid"
//                 borderColor="orange.200"
//               >
//                 <StatLabel color="orange.600">
//                   <HStack>
//                     <Icon as={FiActivity} />
//                     <Text>Recorded Expenses</Text>
//                   </HStack>
//                 </StatLabel>
//                 <StatNumber color="orange.700">{stats.count}</StatNumber>
//                 <StatHelpText>transactions in period</StatHelpText>
//               </Stat>

//               <Stat
//                 p={4}
//                 bg="purple.50"
//                 borderRadius="xl"
//                 border="1px solid"
//                 borderColor="purple.200"
//               >
//                 <StatLabel color="purple.600">
//                   <HStack>
//                     <Icon as={FiTrendingDown} />
//                     <Text>Average per Expense</Text>
//                   </HStack>
//                 </StatLabel>
//                 <StatNumber color="purple.700">
//                   ${stats.average.toLocaleString('en-US', { minimumFractionDigits: 2 })}
//                 </StatNumber>
//                 <StatHelpText>average value</StatHelpText>
//               </Stat>

//               <Stat
//                 p={4}
//                 bg="blue.50"
//                 borderRadius="xl"
//                 border="1px solid"
//                 borderColor="blue.200"
//               >
//                 <StatLabel color="blue.600">
//                   <HStack>
//                     <Icon as={FiAlertTriangle} />
//                     <Text>Highest Expense</Text>
//                   </HStack>
//                 </StatLabel>
//                 <StatNumber color="blue.700">
//                   ${(stats.maxExpense.amount || 0).toLocaleString('en-US', { minimumFractionDigits: 2 })}
//                 </StatNumber>
//                 <StatHelpText>{stats.maxExpense.category || 'N/A'}</StatHelpText>
//               </Stat>
//             </Grid>

//             <Divider />

//             <Tabs variant="enclosed" colorScheme="red" isLazy>
//               <TabList>
//                 <Tab>Timeline Evolution</Tab>
//                 <Tab>By Category</Tab>
//                 <Tab>Spending Patterns</Tab>
//                 <Tab>Detailed Analysis</Tab>
//               </TabList>

//               <TabPanels>
//                 <TabPanel>
//                   <Box h="400px" minW={0}>
//                     <Text fontSize="lg" fontWeight="bold" mb={4}>
//                       Expense Evolution Over Time
//                     </Text>
//                     {chartReady && (
//                       <ResponsiveContainer width="100%" height="100%">
//                         <ComposedChart data={timelineData}>
//                           <CartesianGrid strokeDasharray="3 3" />
//                           <XAxis dataKey="month" />
//                           <YAxis />
//                           <Tooltip
//                             formatter={(value, name) => [
//                               `$${Number(value).toLocaleString('en-US', { minimumFractionDigits: 2 })}`,
//                               name === 'total' ? 'Total' : name === 'average' ? 'Average' : 'Count'
//                             ]}
//                           />
//                           <Legend />
//                           <Area
//                             type="monotone"
//                             dataKey="total"
//                             stroke="#EF4444"
//                             fill="#EF4444"
//                             fillOpacity={0.3}
//                             name="Total"
//                           />
//                           <Line
//                             type="monotone"
//                             dataKey="average"
//                             stroke="#F59E0B"
//                             strokeWidth={2}
//                             name="Average"
//                           />
//                           <Bar dataKey="count" fill="#8B5CF6" name="Count" />
//                         </ComposedChart>
//                       </ResponsiveContainer>
//                     )}
//                   </Box>
//                 </TabPanel>

//                 <TabPanel>
//                   <Grid templateColumns={{ base: "1fr", lg: "1fr 1fr" }} gap={8}>
//                     <Box minW={0}>
//                       <Text fontSize="lg" fontWeight="bold" mb={4}>
//                         Distribution by Category
//                       </Text>
//                       <Box h="300px" minW={0}>
//                         {chartReady && (
//                           <ResponsiveContainer width="100%" height="100%">
//                             <PieChart>
//                               <Pie
//                                 data={categoryData}
//                                 cx="50%"
//                                 cy="50%"
//                                 labelLine={false}
//                                 label={({ name, percentage }) => `${name} (${percentage.toFixed(1)}%)`}
//                                 outerRadius={80}
//                                 dataKey="value"
//                               >
//                                 {categoryData.map((entry, index) => (
//                                   <Cell key={`cell-${index}`} fill={entry.color} />
//                                 ))}
//                               </Pie>
//                               <Tooltip
//                                 formatter={(value) => [
//                                   `$${Number(value).toLocaleString('en-US', { minimumFractionDigits: 2 })}`,
//                                   'Total'
//                                 ]}
//                               />
//                             </PieChart>
//                           </ResponsiveContainer>
//                         )}
//                       </Box>
//                     </Box>

//                     <VStack align="stretch" spacing={4} minW={0}>
//                       <Text fontSize="lg" fontWeight="bold">
//                         Category Ranking
//                       </Text>
//                       {categoryData.slice(0, 6).map((category, index) => (
//                         <Box
//                           key={index}
//                           p={4}
//                           borderRadius="lg"
//                           border="1px solid"
//                           borderColor={borderColor}
//                           bg={categoryBgColor}
//                           minW={0}
//                         >
//                           <Flex justify="space-between" align="center" mb={2}>
//                             <HStack>
//                               <Badge colorScheme="red" variant="solid">#{index + 1}</Badge>
//                               <Box w={4} h={4} bg={category.color} borderRadius="full" />
//                               <Text fontWeight="medium">{category.name}</Text>
//                             </HStack>
//                             <Badge colorScheme="orange">
//                               {category.count} expenses
//                             </Badge>
//                           </Flex>
//                           <Text fontSize="lg" fontWeight="bold" color="red.600">
//                             ${category.value.toLocaleString('en-US', { minimumFractionDigits: 2 })}
//                           </Text>
//                           <Progress
//                             value={category.percentage}
//                             colorScheme="red"
//                             size="sm"
//                             mt={2}
//                           />
//                         </Box>
//                       ))}
//                     </VStack>
//                   </Grid>
//                 </TabPanel>

//                 <TabPanel>
//                   <VStack spacing={8} align="stretch" minW={0}>
//                     <Box minW={0}>
//                       <Text fontSize="lg" fontWeight="bold" mb={4}>
//                         Spending by Day of Week
//                       </Text>
//                       <Box h="300px" minW={0}>
//                         {chartReady && (
//                           <ResponsiveContainer width="100%" height="100%">
//                             <BarChart data={spendingPatterns}>
//                               <CartesianGrid strokeDasharray="3 3" />
//                               <XAxis dataKey="day" />
//                               <YAxis />
//                               <Tooltip
//                                 formatter={(value) => [
//                                   `$${Number(value).toLocaleString('en-US', { minimumFractionDigits: 2 })}`,
//                                   'Total Spent'
//                                 ]}
//                               />
//                               <Bar dataKey="amount" fill="#EF4444" />
//                             </BarChart>
//                           </ResponsiveContainer>
//                         )}
//                       </Box>
//                     </Box>

//                     <Box minW={0}>
//                       <Text fontSize="lg" fontWeight="bold" mb={4}>
//                         Last 30 Days - Daily Spending
//                       </Text>
//                       <Box h="300px" minW={0}>
//                         {chartReady && (
//                           <ResponsiveContainer width="100%" height="100%">
//                             <AreaChart data={dailyData}>
//                               <CartesianGrid strokeDasharray="3 3" />
//                               <XAxis dataKey="date" />
//                               <YAxis />
//                               <Tooltip
//                                 formatter={(value) => [
//                                   `$${Number(value).toLocaleString('en-US', { minimumFractionDigits: 2 })}`,
//                                   'Expense'
//                                 ]}
//                               />
//                               <Area
//                                 type="monotone"
//                                 dataKey="amount"
//                                 stroke="#EF4444"
//                                 fill="#EF4444"
//                                 fillOpacity={0.6}
//                               />
//                             </AreaChart>
//                           </ResponsiveContainer>
//                         )}
//                       </Box>
//                     </Box>
//                   </VStack>
//                 </TabPanel>

//                 <TabPanel>
//                   <VStack spacing={6} align="stretch">
//                     <Text fontSize="lg" fontWeight="bold">
//                       Insights and Recommendations
//                     </Text>

//                     <Grid templateColumns={{ base: "1fr", md: "repeat(2, 1fr)" }} gap={6}>
//                       <Box
//                         p={6}
//                         borderRadius="xl"
//                         bg={useColorModeValue('red.50', 'red.900')}
//                         border="1px solid"
//                         borderColor={useColorModeValue('red.200', 'red.700')}
//                       >
//                         <Text fontSize="md" fontWeight="bold" mb={3} color="red.700">
//                           🚨 Spending Control
//                         </Text>
//                         <Text fontSize="sm" color="red.600">
//                           {stats.growth >= 0
//                             ? `Your spending increased ${stats.growth.toFixed(1)}% compared to the previous period. Consider reviewing your expenses.`
//                             : `Congratulations! Your spending decreased ${Math.abs(stats.growth).toFixed(1)}% compared to the previous period.`}
//                         </Text>
//                       </Box>

//                       <Box
//                         p={6}
//                         borderRadius="xl"
//                         bg={useColorModeValue('orange.50', 'orange.900')}
//                         border="1px solid"
//                         borderColor={useColorModeValue('orange.200', 'orange.700')}
//                       >
//                         <Text fontSize="md" fontWeight="bold" mb={3} color="orange.700">
//                           📊 Main Category
//                         </Text>
//                         <Text fontSize="sm" color="orange.600">
//                           {categoryData.length > 0
//                             ? `${categoryData[0].name} is your largest spending category (${categoryData[0].percentage.toFixed(1)}%). ${categoryData[0].percentage > 40 ? 'Consider diversifying your spending.' : 'Balanced distribution!'}` 
//                             : 'Add more expenses to see detailed analysis.'}
//                         </Text>
//                       </Box>

//                       <Box
//                         p={6}
//                         borderRadius="xl"
//                         bg={useColorModeValue('purple.50', 'purple.900')}
//                         border="1px solid"
//                         borderColor={useColorModeValue('purple.200', 'purple.700')}
//                       >
//                         <Text fontSize="md" fontWeight="bold" mb={3} color="purple.700">
//                           💡 Savings Opportunity
//                         </Text>
//                         <Text fontSize="sm" color="purple.600">
//                           {categoryData.length > 0
//                             ? `By reducing 10% in ${categoryData[0].name}, you would save $${(categoryData[0].value * 0.1).toFixed(2)} per period.`
//                             : 'Record more expenses to receive savings tips.'}
//                         </Text>
//                       </Box>

//                       <Box
//                         p={6}
//                         borderRadius="xl"
//                         bg={useColorModeValue('blue.50', 'blue.900')}
//                         border="1px solid"
//                         borderColor={useColorModeValue('blue.200', 'blue.700')}
//                       >
//                         <Text fontSize="md" fontWeight="bold" mb={3} color="blue.700">
//                           📈 Reduction Goal
//                         </Text>
//                         <Text fontSize="sm" color="blue.600">
//                           A realistic goal would be to reduce your spending by 5-10% in the next period, saving between ${(stats.total * 0.05).toFixed(2)} and ${(stats.total * 0.1).toFixed(2)}.
//                         </Text>
//                       </Box>
//                     </Grid>
//                   </VStack>
//                 </TabPanel>
//               </TabPanels>
//             </Tabs>
//           </VStack>
//         </ModalBody>
//       </ModalContent>
//     </Modal>
//   );
// }
