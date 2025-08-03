import React from 'react';
import {
  Modal, ModalOverlay, ModalContent, ModalHeader, ModalBody, ModalCloseButton,
  VStack, HStack, Text, Icon, IconButton, Divider,
  Tabs, TabList, TabPanels, Tab, TabPanel, useColorModeValue
} from '@chakra-ui/react';
import { FiTrendingUp, FiRefreshCw } from 'react-icons/fi';

// Hooks
import { useAnalyticsState } from '../hooks/useAnalyticsState';
import { useAnalyticsCalculations } from '../hooks/useAnalyticsCalculations';

// Components
import AnalyticsOverview from '../components/analytics/AnalyticsOverview';
import BudgetAlert from '../components/analytics/BudgetAlert';
import GrowthChart from '../components/analytics/GrowthChart';
import SavingsCalculator from '../components/analytics/SavingsCalculator';
import ScenariosAnalysis from '../components/analytics/ScenariosAnalysis';
import InsightsAndTips from '../components/analytics/InsightsAndTips';

export default function SavingsAnalyticsModal({ 
  isOpen, 
  onClose, 
  currentBalance = 0, 
  monthlyIncome = 0, 
  monthlyExpenses = 0 
}) {
  const bgColor = useColorModeValue('white', 'gray.800');

  // State management
  const {
    savingsRate,
    setSavingsRate,
    investmentReturn,
    setInvestmentReturn,
    timeHorizon,
    setTimeHorizon,
    chartReady,
    refreshData
  } = useAnalyticsState(isOpen);

  // Calculations
  const {
    availableMonthlySavings,
    recommendedMonthlySavings,
    growthProjection,
    finalMetrics,
    scenarioComparisons,
    doublingYears,
    exceedsAvailable
  } = useAnalyticsCalculations({
    currentBalance,
    monthlyIncome,
    monthlyExpenses,
    savingsRate,
    investmentReturn,
    timeHorizon
  });

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="6xl">
      <ModalOverlay bg="blackAlpha.600" backdropFilter="blur(10px)" />
      <ModalContent bg={bgColor} maxH="90vh" overflowY="auto">
        <ModalHeader>
          <HStack spacing={3} justify="space-between">
            <HStack spacing={3}>
              <Icon as={FiTrendingUp} color="purple.500" boxSize={6} />
              <Text fontSize="xl" fontWeight="bold">Savings Growth Analytics</Text>
            </HStack>
            <IconButton
              icon={<FiRefreshCw />}
              variant="ghost"
              onClick={refreshData}
              aria-label="Refresh data"
              colorScheme="purple"
            />
          </HStack>
        </ModalHeader>
        <ModalCloseButton />

        <ModalBody pb={6}>
          <VStack spacing={6} align="stretch">
            {/* Financial Overview */}
            <AnalyticsOverview
              availableMonthlySavings={availableMonthlySavings}
              recommendedMonthlySavings={recommendedMonthlySavings}
              finalValue={finalMetrics.finalValue}
              totalInterest={finalMetrics.totalInterest}
              savingsRate={savingsRate}
              timeHorizon={timeHorizon}
            />

            {/* Budget Alert */}
            <BudgetAlert
              exceedsAvailable={exceedsAvailable}
              recommendedMonthlySavings={recommendedMonthlySavings}
              availableMonthlySavings={availableMonthlySavings}
            />

            <Divider />

            {/* Main Content Tabs */}
            <Tabs variant="enclosed" colorScheme="purple" isLazy>
              <TabList>
                <Tab>Growth Projection</Tab>
                <Tab>Savings Calculator</Tab>
                <Tab>Scenarios Analysis</Tab>
                <Tab>Insights & Tips</Tab>
              </TabList>

              <TabPanels>
                {/* Growth Projection Tab */}
                <TabPanel>
                  <GrowthChart
                    growthProjection={growthProjection}
                    chartReady={chartReady}
                    totalContributed={finalMetrics.totalContributed}
                    totalInterest={finalMetrics.totalInterest}
                    finalValue={finalMetrics.finalValue}
                  />
                </TabPanel>

                {/* Savings Calculator Tab */}
                <TabPanel>
                  <SavingsCalculator
                    savingsRate={savingsRate}
                    setSavingsRate={setSavingsRate}
                    investmentReturn={investmentReturn}
                    setInvestmentReturn={setInvestmentReturn}
                    timeHorizon={timeHorizon}
                    setTimeHorizon={setTimeHorizon}
                    monthlyIncome={monthlyIncome}
                    recommendedMonthlySavings={recommendedMonthlySavings}
                    totalContributed={finalMetrics.totalContributed}
                    totalInterest={finalMetrics.totalInterest}
                    finalValue={finalMetrics.finalValue}
                  />
                </TabPanel>

                {/* Scenarios Analysis Tab */}
                <TabPanel>
                  <ScenariosAnalysis scenarioComparisons={scenarioComparisons} />
                </TabPanel>

                {/* Insights & Tips Tab */}
                <TabPanel>
                  <InsightsAndTips
                    doublingYears={doublingYears}
                    investmentReturn={investmentReturn}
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