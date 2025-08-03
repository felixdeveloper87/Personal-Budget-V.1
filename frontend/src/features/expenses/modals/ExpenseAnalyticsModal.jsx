import React from 'react';
import {
  Modal, ModalOverlay, ModalContent, ModalHeader, ModalBody, ModalCloseButton,
  VStack, HStack, Text, Icon, IconButton, Badge, Divider,
  Tabs, TabList, TabPanels, Tab, TabPanel, useColorModeValue
} from '@chakra-ui/react';
import { FiTrendingDown, FiRefreshCw } from 'react-icons/fi';

// Hooks
import { useExpenseAnalyticsState } from '../hooks/useExpenseAnalyticsState';
import { useExpenseAnalyticsCalculations } from '../hooks/useExpenseAnalyticsCalculations';

// Components
import ExpenseStatsOverview from '../components/analytics/ExpenseStatsOverview';
import ExpenseTimelineChart from '../components/analytics/ExpenseTimelineChart';
import ExpenseCategoryBreakdown from '../components/analytics/ExpenseCategoryBreakdown';
import ExpenseDailyChart from '../components/analytics/ExpenseDailyChart';
import ExpenseDetailedAnalysis from '../components/analytics/ExpenseDetailedAnalysis';

export default function ExpenseAnalyticsModal({ isOpen, onClose, expenses = [], onRefresh }) {
  const bgColor = useColorModeValue('white', 'gray.800');

  // State management
  const {
    selectedPeriod,
    setSelectedPeriod,
    isRefreshing,
    chartReady,
    handleRefresh
  } = useExpenseAnalyticsState(isOpen, onRefresh);

  // Calculations
  const {
    filteredExpenses,
    timelineData,
    categoryData,
    stats,
    dailyData
  } = useExpenseAnalyticsCalculations(expenses, selectedPeriod);

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="6xl">
      <ModalOverlay bg="blackAlpha.600" backdropFilter="blur(10px)" />
      <ModalContent bg={bgColor} maxH="90vh" overflowY="auto">
        <ModalHeader>
          <HStack spacing={3} justify="space-between">
            <HStack spacing={3}>
              <Icon as={FiTrendingDown} color="red.500" boxSize={6} />
              <Text>Expense Analysis</Text>
              <Badge colorScheme="red" variant="subtle">
                {filteredExpenses.length} expenses
              </Badge>
            </HStack>
            <IconButton
              icon={<FiRefreshCw />}
              aria-label="Refresh data"
              mr={5}
              size="sm"
              variant="ghost"
              colorScheme="red"
              onClick={handleRefresh}
              isLoading={isRefreshing}
              _hover={{ bg: 'red.50' }}
            />
          </HStack>
        </ModalHeader>
        <ModalCloseButton />

        <ModalBody pb={6}>
          <VStack spacing={6} align="stretch">
            {/* Stats Overview */}
            <ExpenseStatsOverview
              selectedPeriod={selectedPeriod}
              setSelectedPeriod={setSelectedPeriod}
              stats={stats}
            />

            <Divider />

            {/* Charts */}
            <Tabs variant="enclosed" colorScheme="red" isLazy>
              <TabList>
                <Tab>Timeline Evolution</Tab>
                <Tab>By Category</Tab>
                <Tab>Last 30 Days</Tab>
                <Tab>Detailed Analysis</Tab>
              </TabList>

              <TabPanels>
                <TabPanel>
                  <ExpenseTimelineChart
                    timelineData={timelineData}
                    chartReady={chartReady}
                  />
                </TabPanel>

                <TabPanel>
                  <ExpenseCategoryBreakdown
                    categoryData={categoryData}
                    chartReady={chartReady}
                  />
                </TabPanel>

                <TabPanel>
                  <ExpenseDailyChart
                    dailyData={dailyData}
                    chartReady={chartReady}
                  />
                </TabPanel>

                <TabPanel>
                  <ExpenseDetailedAnalysis
                    stats={stats}
                    categoryData={categoryData}
                    selectedPeriod={selectedPeriod}
                  />
                </TabPanel>
              </TabPanels>
            </Tabs>
          </VStack>
        </ModalBody>
      </ModalContent>
    </Modal>
  );
}