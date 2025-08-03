// import React, { useState, useMemo, useEffect } from 'react';
// import {
//   Modal, ModalOverlay, ModalContent, ModalHeader, ModalBody, ModalCloseButton,
//   Box, VStack, HStack, Text, Select, Grid, Stat, StatLabel, StatNumber,
//   StatHelpText, StatArrow, Badge, Divider, useColorModeValue, Icon,
//   Tabs, TabList, TabPanels, Tab, TabPanel, Progress, Flex, IconButton
// } from '@chakra-ui/react';
// import {
//   LineChart, Line, AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
//   XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
// } from 'recharts';
// import { FiTrendingUp, FiDollarSign, FiCalendar, FiTarget, FiActivity, FiRefreshCw } from 'react-icons/fi';
// import { format, parseISO, startOfMonth, endOfMonth, eachMonthOfInterval, subMonths } from 'date-fns';
// import { enUS } from 'date-fns/locale';

// const COLORS = ['#10B981', '#3B82F6', '#8B5CF6', '#F59E0B', '#EF4444', '#06B6D4'];

// export default function IncomeAnalyticsModal({ isOpen, onClose, incomes = [], onRefresh }) {
//   const [selectedPeriod, setSelectedPeriod] = useState('6months');
//   const [isRefreshing, setIsRefreshing] = useState(false);
//   const [chartReady, setChartReady] = useState(false);

//   const bgColor = useColorModeValue('white', 'gray.800');
//   const borderColor = useColorModeValue('gray.200', 'gray.600');
//   const categoryBgColor = useColorModeValue('gray.50', 'gray.700');

//   // Analysis section colors
//   const blueBgColor = useColorModeValue('blue.50', 'blue.900');
//   const blueBorderColor = useColorModeValue('blue.200', 'blue.700');
//   const greenBgColor = useColorModeValue('green.50', 'green.900');
//   const greenBorderColor = useColorModeValue('green.200', 'green.700');
//   const purpleBgColor = useColorModeValue('purple.50', 'purple.900');
//   const purpleBorderColor = useColorModeValue('purple.200', 'purple.700');
//   const orangeBgColor = useColorModeValue('orange.50', 'orange.900');
//   const orangeBorderColor = useColorModeValue('orange.200', 'orange.700');

//   // Kick off chart readiness when modal opens or period changes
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

//   // Manual refresh
//   const handleRefresh = async () => {
//     if (onRefresh) {
//       setIsRefreshing(true);
//       await onRefresh();
//       setTimeout(() => setIsRefreshing(false), 500);
//     }
//   };

//   // Filter incomes by period
//   const filteredIncomes = useMemo(() => {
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

//     return incomes.filter(income => {
//       try {
//         const incomeDate = parseISO(income.date);
//         return incomeDate >= startDate;
//       } catch {
//         return false;
//       }
//     });
//   }, [incomes, selectedPeriod]);

//   // Timeline data
//   const timelineData = useMemo(() => {
//     const now = new Date();
//     const monthsInterval = selectedPeriod === '1year' ? 12 : 6;
//     const months = eachMonthOfInterval({
//       start: subMonths(now, monthsInterval),
//       end: now
//     });

//     return months.map(month => {
//       const monthIncomes = filteredIncomes.filter(income => {
//         const incomeDate = parseISO(income.date);
//         return incomeDate >= startOfMonth(month) && incomeDate <= endOfMonth(month);
//       });

//       const total = monthIncomes.reduce((sum, income) => sum + parseFloat(income.amount || 0), 0);
//       const count = monthIncomes.length;

//       return {
//         month: format(month, 'MMM yyyy', { locale: enUS }),
//         total,
//         count,
//         average: count > 0 ? total / count : 0
//       };
//     });
//   }, [filteredIncomes, selectedPeriod]);

//   // Category breakdown
//   const categoryData = useMemo(() => {
//     const categories = {};
//     filteredIncomes.forEach(income => {
//       const category = income.category || 'Others';
//       if (!categories[category]) {
//         categories[category] = { total: 0, count: 0 };
//       }
//       categories[category].total += parseFloat(income.amount || 0);
//       categories[category].count += 1;
//     });

//     const totalSum = filteredIncomes.reduce((sum, inc) => sum + parseFloat(inc.amount || 0), 0) || 1;

//     return Object.entries(categories)
//       .map(([name, data], index) => ({
//         name,
//         value: data.total,
//         count: data.count,
//         color: COLORS[index % COLORS.length],
//         percentage: (data.total / totalSum) * 100
//       }))
//       .sort((a, b) => b.value - a.value);
//   }, [filteredIncomes]);

//   // Stats
//   const stats = useMemo(() => {
//     const total = filteredIncomes.reduce((sum, income) => sum + parseFloat(income.amount || 0), 0);
//     const count = filteredIncomes.length;
//     const average = count > 0 ? total / count : 0;

//     const now = new Date();
//     const periodMonths = selectedPeriod === '1year' ? 12 : 6;
//     const previousStart = subMonths(now, periodMonths * 2);
//     const previousEnd = subMonths(now, periodMonths);

//     const previousPeriodIncomes = incomes.filter(income => {
//       try {
//         const incomeDate = parseISO(income.date);
//         return incomeDate >= previousStart && incomeDate <= previousEnd;
//       } catch {
//         return false;
//       }
//     });

//     const previousTotal = previousPeriodIncomes.reduce((sum, income) => sum + parseFloat(income.amount || 0), 0);
//     const growth = previousTotal > 0 ? ((total - previousTotal) / previousTotal) * 100 : 0;

//     return { total, count, average, growth };
//   }, [filteredIncomes, incomes, selectedPeriod]);

//   // Daily (last 30d)
//   const dailyData = useMemo(() => {
//     const thirtyDaysAgo = subMonths(new Date(), 1);
//     const grouped = filteredIncomes
//       .filter(income => {
//         const incomeDate = parseISO(income.date);
//         return incomeDate >= thirtyDaysAgo;
//       })
//       .reduce((acc, income) => {
//         const date = format(parseISO(income.date), 'MM/dd');
//         if (!acc[date]) acc[date] = 0;
//         acc[date] += parseFloat(income.amount || 0);
//         return acc;
//       }, {});

//     return Object.entries(grouped)
//       .map(([date, amount]) => ({ date, amount }))
//       .sort((a, b) => {
//         const [ma, da] = a.date.split('/').map(Number);
//         const [mb, db] = b.date.split('/').map(Number);
//         const daObj = new Date(new Date().getFullYear(), ma - 1, da);
//         const dbObj = new Date(new Date().getFullYear(), mb - 1, db);
//         return daObj - dbObj;
//       });
//   }, [filteredIncomes]);

//   return (
//     <Modal isOpen={isOpen} onClose={onClose} size="6xl">
//       <ModalOverlay bg="blackAlpha.600" backdropFilter="blur(10px)" />
//       <ModalContent bg={bgColor} maxH="90vh" overflowY="auto">
//         <ModalHeader>
//           <HStack spacing={3} justify="space-between">
//             <HStack spacing={3}>
//               <Icon as={FiActivity} color="green.500" boxSize={6} />
//               <Text>Income Analysis</Text>
//               <Badge colorScheme="green" variant="subtle">
//                 {filteredIncomes.length} incomes
//               </Badge>
//             </HStack>
//             <IconButton
//               icon={<FiRefreshCw />}
//               aria-label="Refresh data"
//               mr={5}
//               size="sm"
//               variant="ghost"
//               colorScheme="green"
//               onClick={handleRefresh}
//               isLoading={isRefreshing}
//               _hover={{ bg: 'green.50' }}
//             />
//           </HStack>
//         </ModalHeader>
//         <ModalCloseButton />

//         <ModalBody pb={6}>
//           <VStack spacing={6} align="stretch">
//             {/* Controls */}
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

//             {/* Stats */}
//             <Grid templateColumns={{ base: "1fr", md: "repeat(4, 1fr)" }} gap={6}>
//               <Stat
//                 p={4}
//                 bg="green.50"
//                 borderRadius="xl"
//                 border="1px solid"
//                 borderColor="green.200"
//               >
//                 <StatLabel color="green.600">
//                   <HStack>
//                     <Icon as={FiDollarSign} />
//                     <Text>Total Income</Text>
//                   </HStack>
//                 </StatLabel>
//                 <StatNumber color="green.700">
//                   ${stats.total.toLocaleString('en-US', { minimumFractionDigits: 2 })}
//                 </StatNumber>
//                 <StatHelpText>
//                   <StatArrow type={stats.growth >= 0 ? 'increase' : 'decrease'} />
//                   {Math.abs(stats.growth).toFixed(1)}% vs previous period
//                 </StatHelpText>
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
//                     <Icon as={FiTarget} />
//                     <Text>Recorded Incomes</Text>
//                   </HStack>
//                 </StatLabel>
//                 <StatNumber color="blue.700">{stats.count}</StatNumber>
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
//                     <Icon as={FiTrendingUp} />
//                     <Text>Average per Income</Text>
//                   </HStack>
//                 </StatLabel>
//                 <StatNumber color="purple.700">
//                   ${stats.average.toLocaleString('en-US', { minimumFractionDigits: 2 })}
//                 </StatNumber>
//                 <StatHelpText>average value</StatHelpText>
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
//                     <Icon as={FiCalendar} />
//                     <Text>Monthly Frequency</Text>
//                   </HStack>
//                 </StatLabel>
//                 <StatNumber color="orange.700">
//                   {((stats.count || 0) / (selectedPeriod === '1year' ? 12 : 6)).toFixed(1)}
//                 </StatNumber>
//                 <StatHelpText>incomes/month</StatHelpText>
//               </Stat>
//             </Grid>

//             <Divider />

//             {/* Charts */}
//             <Tabs variant="enclosed" colorScheme="green" isLazy>
//               <TabList>
//                 <Tab>Timeline Evolution</Tab>
//                 <Tab>By Category</Tab>
//                 <Tab>Last 30 Days</Tab>
//                 <Tab>Detailed Analysis</Tab>
//               </TabList>

//               <TabPanels>
//                 <TabPanel>
//                   <Box h="400px" minW={0}>
//                     <Text fontSize="lg" fontWeight="bold" mb={4}>
//                       Income Evolution Over Time
//                     </Text>
//                     {chartReady && (
//                       <ResponsiveContainer width="100%" height="100%">
//                         <AreaChart data={timelineData}>
//                           <CartesianGrid strokeDasharray="3 3" />
//                           <XAxis dataKey="month" />
//                           <YAxis />
//                           <Tooltip
//                             formatter={(value, name) => [
//                               `$${Number(value).toLocaleString('en-US', { minimumFractionDigits: 2 })}`,
//                               name === 'total' ? 'Total' : 'Average'
//                             ]}
//                           />
//                           <Legend />
//                           <Area
//                             type="monotone"
//                             dataKey="total"
//                             stroke="#10B981"
//                             fill="#10B981"
//                             fillOpacity={0.3}
//                             name="Total"
//                           />
//                           <Line
//                             type="monotone"
//                             dataKey="average"
//                             stroke="#3B82F6"
//                             strokeWidth={2}
//                             name="Average"
//                           />
//                         </AreaChart>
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
//                         Category Details
//                       </Text>
//                       {categoryData.map((category, index) => (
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
//                               <Box w={4} h={4} bg={category.color} borderRadius="full" />
//                               <Text fontWeight="medium">{category.name}</Text>
//                             </HStack>
//                             <Badge colorScheme="green">
//                               {category.count} incomes
//                             </Badge>
//                           </Flex>
//                           <Text fontSize="lg" fontWeight="bold" color="green.600">
//                             ${category.value.toLocaleString('en-US', { minimumFractionDigits: 2 })}
//                           </Text>
//                           <Progress
//                             value={category.percentage}
//                             colorScheme="green"
//                             size="sm"
//                             mt={2}
//                           />
//                         </Box>
//                       ))}
//                     </VStack>
//                   </Grid>
//                 </TabPanel>

//                 <TabPanel>
//                   <Box h="400px" minW={0}>
//                     <Text fontSize="lg" fontWeight="bold" mb={4}>
//                       Daily Income - Last 30 Days
//                     </Text>
//                     {chartReady && (
//                       <ResponsiveContainer width="100%" height="100%">
//                         <BarChart data={dailyData}>
//                           <CartesianGrid strokeDasharray="3 3" />
//                           <XAxis dataKey="date" />
//                           <YAxis />
//                           <Tooltip
//                             formatter={(value) => [
//                               `$${Number(value).toLocaleString('en-US', { minimumFractionDigits: 2 })}`,
//                               'Income'
//                             ]}
//                           />
//                           <Bar dataKey="amount" fill="#10B981" />
//                         </BarChart>
//                       </ResponsiveContainer>
//                     )}
//                   </Box>
//                 </TabPanel>

//                 <TabPanel>
//                   <VStack spacing={6} align="stretch">
//                     <Text fontSize="lg" fontWeight="bold">
//                       Detailed Analysis
//                     </Text>

//                     <Grid templateColumns={{ base: "1fr", md: "repeat(2, 1fr)" }} gap={6}>
//                       <Box
//                         p={6}
//                         borderRadius="xl"
//                         bg={blueBgColor}
//                         border="1px solid"
//                         borderColor={blueBorderColor}
//                       >
//                         <Text fontSize="md" fontWeight="bold" mb={3} color="blue.700">
//                           📈 Growth Trend
//                         </Text>
//                         <Text fontSize="sm" color="blue.600">
//                           {stats.growth >= 0
//                             ? `Your income grew ${stats.growth.toFixed(1)}% compared to the previous period. Keep it up!`
//                             : `Your income decreased ${Math.abs(stats.growth).toFixed(1)}% compared to the previous period. Consider diversifying your income sources.`}
//                         </Text>
//                       </Box>

//                       <Box
//                         p={6}
//                         borderRadius="xl"
//                         bg={greenBgColor}
//                         border="1px solid"
//                         borderColor={greenBorderColor}
//                       >
//                         <Text fontSize="md" fontWeight="bold" mb={3} color="green.700">
//                           💰 Dominant Category
//                         </Text>
//                         <Text fontSize="sm" color="green.600">
//                           {categoryData.length > 0
//                             ? `${categoryData[0].name} represents ${categoryData[0].percentage.toFixed(1)}% of your total income.`
//                             : 'Add more incomes to see detailed analysis.'}
//                         </Text>
//                       </Box>

//                       <Box
//                         p={6}
//                         borderRadius="xl"
//                         bg={purpleBgColor}
//                         border="1px solid"
//                         borderColor={purpleBorderColor}
//                       >
//                         <Text fontSize="md" fontWeight="bold" mb={3} color="purple.700">
//                           🎯 Suggested Goal
//                         </Text>
//                         <Text fontSize="sm" color="purple.600">
//                           Based on your history, a realistic goal would be to increase your income by 10-15% in the next period.
//                         </Text>
//                       </Box>

//                       <Box
//                         p={6}
//                         borderRadius="xl"
//                         bg={orangeBgColor}
//                         border="1px solid"
//                         borderColor={orangeBorderColor}
//                       >
//                         <Text fontSize="md" fontWeight="bold" mb={3} color="orange.700">
//                           📊 Consistency
//                         </Text>
//                         <Text fontSize="sm" color="orange.600">
//                           You record an average of {((stats.count || 0) / (selectedPeriod === '1year' ? 12 : 6)).toFixed(1)} incomes per month.
//                           {((stats.count || 0) / (selectedPeriod === '1year' ? 12 : 6)) >= 4
//                             ? ' Excellent consistency!'
//                             : ' Try to be more consistent in recording.'}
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
