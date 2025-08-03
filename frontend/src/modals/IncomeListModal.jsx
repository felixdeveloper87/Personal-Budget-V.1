import React, { useState, useMemo } from 'react';
import {
    Modal, ModalOverlay, ModalContent, ModalHeader, ModalCloseButton,
    ModalBody, VStack, HStack, Input, Select, Box, Text,
    Accordion, AccordionItem, AccordionButton, AccordionPanel, AccordionIcon,
    Button, ModalFooter
} from '@chakra-ui/react';
import { format, parseISO } from 'date-fns';
import { enGB } from 'date-fns/locale';



export default function IncomeListModal({ isOpen, onClose, incomes, onDelete }) {
    const [filters, setFilters] = useState({
        min: '', max: '', year: '', month: '', category: ''
    });


    const handleChange = (e) => {
        setFilters({ ...filters, [e.target.name]: e.target.value });
    };

    const uniqueYears = useMemo(() => {
        const years = new Set();
        incomes
            .filter(item => item && item.date && !isNaN(new Date(item.date)))
            .forEach((item) => {
                const year = new Date(item.date).getFullYear();
                years.add(year);
            });
        return Array.from(years).sort((a, b) => b - a);
    }, [incomes]);



    const filtered = useMemo(() => {
        return incomes
            .filter(income => income && income.date && !isNaN(new Date(income.date)))
            .filter((income) => {
                const date = new Date(income.date);
                const yearMatch = !filters.year || date.getFullYear() === Number(filters.year);
                const monthMatch = !filters.month || (date.getMonth() + 1) === Number(filters.month);
                return (!filters.min || income.amount >= parseFloat(filters.min)) &&
                    (!filters.max || income.amount <= parseFloat(filters.max)) &&
                    yearMatch &&
                    monthMatch &&
                    (!filters.category || income.category === filters.category);
            });
    }, [filters, incomes]);



    // ✅ Agrupar por "Month Year"
    const grouped = useMemo(() => {
        const map = {};
        filtered.forEach((item) => {
            const key = format(new Date(item.date), 'MMMM yyyy', { locale: enGB });
            if (!map[key]) map[key] = [];
            map[key].push(item);
        });
        return Object.entries(map); // [ [ "July 2025", [income1, income2] ], ... ]
    }, [filtered]);

    const exportAllToCSV = () => {
        const csvHeader = "Date,Source,Amount,Category,Recurring,RecurrencePattern";
        const csvContent = filtered.map(item =>
            `${item.date},${item.source},${item.amount},${item.category},${item.recurring},${item.recurrencePattern || ""}`
        );

        const blob = new Blob([csvHeader + "\n" + csvContent.join("\n")], { type: 'text/csv' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `incomes-all.csv`;
        a.click();
        URL.revokeObjectURL(url);
    };

    const exportMonthToCSV = (label, items) => {
        const csvHeader = "Date,Source,Amount,Category,Recurring,RecurrencePattern";
        const csvContent = items.map(item =>
            `${item.date},${item.source},${item.amount},${item.category},${item.recurring},${item.recurrencePattern || ""}`
        );

        const blob = new Blob([csvHeader + "\n" + csvContent.join("\n")], { type: 'text/csv' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `incomes-${label.replace(" ", "-").toLowerCase()}.csv`;
        a.click();
        URL.revokeObjectURL(url);
    };



    return (
        <Modal isOpen={isOpen} onClose={onClose} size="xl" scrollBehavior="inside">
            <ModalOverlay bg="blackAlpha.300" backdropFilter="blur(10px)" />
            <ModalContent 
                bg="white" 
                boxShadow="2xl"
                borderRadius="xl"
                border="1px solid"
                borderColor="gray.200"
            >
                <Box 
                    as={ModalHeader}
                    bgGradient="linear(to-r, green.400, teal.400)" 
                    color="white"
                    borderTopRadius="xl"
                    py={4}
                    display="flex"
                    alignItems="center"
                    justifyContent="space-between"
                >
                    <Text>All Incomes</Text>
                    <Button 
                        size="xs"
                        mr ={8}
                        bg="whiteAlpha.300"
                        color="white"
                        _hover={{ bg: "whiteAlpha.400" }}
                        onClick={exportAllToCSV}>
                        Export All to CSV
                    </Button>
                </Box>
                <ModalCloseButton color="white" top="4" />
                <ModalBody>
                    <Accordion allowToggle mb={4}>
                        <AccordionItem border="1px solid #CBD5E0" borderRadius="md">
                            <h2>
                                <AccordionButton>
                                    <Box flex="1" textAlign="left" fontWeight="bold">
                                        Search
                                    </Box>
                                    <AccordionIcon />
                                </AccordionButton>
                            </h2>
                            <AccordionPanel pb={4}>
                                <VStack spacing={4} align="stretch">
                                    <HStack>
                                        <Input name="min" placeholder="Min value" onChange={handleChange} />
                                        <Input name="max" placeholder="Max value" onChange={handleChange} />
                                    </HStack>

                                    <HStack>
                                        <Select name="year" placeholder="Select year" onChange={handleChange}>
                                            {uniqueYears.map((year) => (
                                                <option key={year} value={year}>{year}</option>
                                            ))}
                                        </Select>

                                        <Select name="month" placeholder="Select month" onChange={handleChange}>
                                            <option value="1">January</option>
                                            <option value="2">February</option>
                                            <option value="3">March</option>
                                            <option value="4">April</option>
                                            <option value="5">May</option>
                                            <option value="6">June</option>
                                            <option value="7">July</option>
                                            <option value="8">August</option>
                                            <option value="9">September</option>
                                            <option value="10">October</option>
                                            <option value="11">November</option>
                                            <option value="12">December</option>
                                        </Select>
                                    </HStack>

                                    <Select name="category" placeholder="Select category" onChange={handleChange}>
                                        <option value="SALARY">SALARY</option>
                                        <option value="BONUS">BONUS</option>
                                        <option value="INVESTMENT">INVESTMENT</option>
                                        <option value="GIFT">GIFT</option>
                                        <option value="REFUND">REFUND</option>
                                        <option value="OTHER">OTHER</option>
                                    </Select>
                                </VStack>
                            </AccordionPanel>
                        </AccordionItem>
                    </Accordion>


                    <Accordion allowMultiple defaultIndex={[0]}>
                        {grouped.map(([groupLabel, items]) => (
                            <AccordionItem key={groupLabel}>
                                <h2>
                                    <AccordionButton>
                                        <Box flex="1" textAlign="left" fontWeight="bold">{groupLabel}</Box>
                                        <AccordionIcon />
                                    </AccordionButton>
                                </h2>
                                <AccordionPanel pb={4}>
                                    <Button
                                        size="xs"
                                        bgGradient="linear(to-r, green.400, teal.400)"
                                        color="white"
                                        _hover={{ bgGradient: "linear(to-r, green.500, teal.500)", boxShadow: "md" }}
                                        mb={3}
                                        alignSelf="flex-end"
                                        onClick={() => exportMonthToCSV(groupLabel, items)}
                                    >
                                        Export {groupLabel} to CSV
                                    </Button>

                                    <VStack spacing={3} align="stretch">
                                        {items.map((income) => (
                                            <Box key={income.id} p={3} borderWidth="1px" borderRadius="md">
                                                <HStack justify="space-between" align="start">
                                                    <Box>
                                                        <Text><strong>Source:</strong> {income.source}</Text>
                                                        <Text><strong>Amount:</strong> £{income.amount}</Text>
                                                        <Text><strong>Date:</strong> {format(parseISO(income.date), 'dd MMM yyyy')}</Text>
                                                        <Text><strong>Category:</strong> {income.category}</Text>
                                                        {income.recurring && (
                                                            <Text><strong>Recurrence:</strong> {income.recurrencePattern}</Text>
                                                        )}
                                                    </Box>
                                                    <Button
                                                        size="sm"
                                                        bgGradient="linear(to-r, red.400, red.600)"
                                                        color="white"
                                                        _hover={{ bgGradient: "linear(to-r, red.500, red.700)", boxShadow: "md" }}
                                                        onClick={() => onDelete(income.id)}
                                                    >
                                                        Delete
                                                    </Button>
                                                </HStack>
                                            </Box>
                                        ))}

                                    </VStack>
                                </AccordionPanel>
                            </AccordionItem>
                        ))}
                    </Accordion>
                </ModalBody>
            </ModalContent>
        </Modal>
    );
}
