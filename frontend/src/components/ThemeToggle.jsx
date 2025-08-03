import { IconButton, useColorMode, useColorModeValue, Tooltip } from '@chakra-ui/react';
import { FiSun, FiMoon } from 'react-icons/fi';
import { keyframes } from '@emotion/react';

const rotate = keyframes`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
`;

const ThemeToggle = () => {
  const { colorMode, toggleColorMode } = useColorMode();
  const isDark = colorMode === 'dark';

  const bgGradient = useColorModeValue(
    'linear(135deg, yellow.400, orange.400)',
    'linear(135deg, blue.400, purple.500)'
  );

  const hoverBg = useColorModeValue(
    'linear(135deg, yellow.500, orange.500)',
    'linear(135deg, blue.500, purple.600)'
  );

  return (
    <Tooltip 
      label={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'} 
      placement="bottom"
    >
      <IconButton
        aria-label="Toggle color mode"
        icon={isDark ? <FiSun /> : <FiMoon />}
        onClick={toggleColorMode}
        size="md"
        borderRadius="full"
        bgGradient={bgGradient}
        color="white"
        boxShadow="0 4px 12px rgba(0,0,0,0.15)"
        _hover={{
          bgGradient: hoverBg,
          transform: 'scale(1.1)',
          boxShadow: '0 6px 20px rgba(0,0,0,0.2)',
        }}
        _active={{
          transform: 'scale(0.95)',
        }}
        transition="all 0.2s ease"
        sx={{
          '& svg': {
            animation: `${rotate} 0.5s ease-in-out`,
          }
        }}
      />
    </Tooltip>
  );
};

export default ThemeToggle;