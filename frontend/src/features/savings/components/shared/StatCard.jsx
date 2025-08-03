import React from 'react';
import { Stat, StatLabel, StatNumber, StatHelpText, HStack, Icon, useColorModeValue } from '@chakra-ui/react';

export default function StatCard({ 
  icon, 
  label, 
  value, 
  helpText, 
  color = 'blue',
  ...props 
}) {
  const bgColor = useColorModeValue(`${color}.50`, `${color}.900`);
  const borderColor = useColorModeValue(`${color}.200`, `${color}.700`);
  const labelColor = useColorModeValue(`${color}.600`, `${color}.300`);
  const numberColor = useColorModeValue(`${color}.700`, `${color}.200`);

  return (
    <Stat
      p={4}
      bg={bgColor}
      borderRadius="lg"
      border="1px solid"
      borderColor={borderColor}
      transition="all 0.2s"
      _hover={{
        transform: "translateY(-2px)",
        boxShadow: "lg"
      }}
      {...props}
    >
      <StatLabel color={labelColor} fontSize="sm" fontWeight="medium">
        {icon ? (
          <HStack spacing={2}>
            <Icon as={icon} boxSize={4} />
            <span>{label}</span>
          </HStack>
        ) : (
          label
        )}
      </StatLabel>
      <StatNumber color={numberColor} fontSize="2xl" fontWeight="bold">
        {value}
      </StatNumber>
      {helpText && (
        <StatHelpText color="gray.500" fontSize="xs">
          {helpText}
        </StatHelpText>
      )}
    </Stat>
  );
}