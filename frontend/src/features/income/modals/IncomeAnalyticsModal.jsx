import React from 'react';
import {
  Modal, ModalOverlay, ModalContent, ModalHeader, ModalBody, ModalCloseButton,
  VStack, HStack, Text, Icon, IconButton, Badge, Divider,
  Tabs, TabList, TabPanels, Tab, TabPanel, useColorModeValue
} from '@chakra-ui/react';
import { FiActivity, FiRefreshCw } from 'react-icons/fi';

// Hooks
import { useIncomeAnalyticsState } from '../hooks/useIncomeAnalyticsState';
import { useIncomeAnalyticsCalculations } from '../hooks/useIncomeAnalyticsCalculations';

// Components
import IncomeStatsOverview from '../components/analytics/IncomeStatsOverview';
import IncomeTimelineChart from '../components/analytics/IncomeTimelineChart';
import IncomeCategoryBreakdown from '../components/analytics/IncomeCategoryBreakdown';
import IncomeDailyChart from '../components/analytics/IncomeDailyChart';
import IncomeDetailedAnalysis from '../components/analytics/IncomeDetailedAnalysis';

export default function IncomeAnalyticsModal({ isOpen, onClose, incomes = [], onRefresh }) {
  const bgColor = useColorModeValue('white', 'gray.800');

  // State management
  const {
    selectedPeriod,
    setSelectedPeriod,
    isRefreshing,
    chartReady,
    handleRefresh
  } = useIncomeAnalyticsState(isOpen, onRefresh);

  // Calculations
  const {
    filteredIncomes,
    timelineData,
    categoryData,
    stats,
    dailyData
  } = useIncomeAnalyticsCalculations(incomes, selectedPeriod);

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="6xl">
      <ModalOverlay bg="blackAlpha.600" backdropFilter="blur(10px)" />
      <ModalContent bg={bgColor} maxH="90vh" overflowY="auto">
        <ModalHeader>
          <HStack spacing={3} justify="space-between">
            <HStack spacing={3}>
              <Icon as={FiActivity} color="green.500" boxSize={6} />
              <Text>Income Analysis</Text>
              <Badge colorScheme="green" variant="subtle">
                {filteredIncomes.length} incomes
              </Badge>
            </HStack>
            <IconButton
              icon={<FiRefreshCw />}
              aria-label="Refresh data"
              mr={5}
              size="sm"
              variant="ghost"
              colorScheme="green"
              onClick={handleRefresh}
              isLoading={isRefreshing}
              _hover={{ bg: 'green.50' }}
            />
          </HStack>
        </ModalHeader>
        <ModalCloseButton />

        <ModalBody pb={6}>
          <VStack spacing={6} align="stretch">
            {/* Stats Overview */}
            <IncomeStatsOverview
              selectedPeriod={selectedPeriod}
              setSelectedPeriod={setSelectedPeriod}
              stats={stats}
            />

            <Divider />

            {/* Charts */}
            <Tabs variant="enclosed" colorScheme="green" isLazy>
              <TabList>
                <Tab>Timeline Evolution</Tab>
                <Tab>By Category</Tab>
                <Tab>Last 30 Days</Tab>
                <Tab>Detailed Analysis</Tab>
              </TabList>

              <TabPanels>
                <TabPanel>
                  <IncomeTimelineChart
                    timelineData={timelineData}
                    chartReady={chartReady}
                  />
                </TabPanel>

                <TabPanel>
                  <IncomeCategoryBreakdown
                    categoryData={categoryData}
                    chartReady={chartReady}
                  />
                </TabPanel>

                <TabPanel>
                  <IncomeDailyChart
                    dailyData={dailyData}
                    chartReady={chartReady}
                  />
                </TabPanel>

                <TabPanel>
                  <IncomeDetailedAnalysis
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