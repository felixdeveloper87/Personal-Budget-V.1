import { motion } from "framer-motion";
import {
    FaSignInAlt,
    FaSignOutAlt,
    FaUserPlus,
    FaPlusCircle,
    FaUniversity,
} from "react-icons/fa";
import { Box, IconButton, Text, Button, useColorModeValue } from "@chakra-ui/react";
import { CloseIcon } from "@chakra-ui/icons";
import { keyframes } from "@emotion/react";

const MotionButton = motion(Button);

// Animações avançadas
const shimmer = keyframes`
  0% { background-position: -200px 0; }
  100% { background-position: calc(200px + 100%) 0; }
`;

const glow = keyframes`
  0% { box-shadow: 0 0 5px rgba(59, 130, 246, 0.3); }
  50% { box-shadow: 0 0 20px rgba(59, 130, 246, 0.6), 0 0 30px rgba(59, 130, 246, 0.4); }
  100% { box-shadow: 0 0 5px rgba(59, 130, 246, 0.3); }
`;

const pulse = keyframes`
  0% { transform: scale(1); }
  50% { transform: scale(1.05); }
  100% { transform: scale(1); }
`;

const BaseButton = ({
    children,
    icon,
    gradient = "teal",
    variant = "solid",
    isGlowing = false,
    ...props
}) => {
    const gradients = {
        teal: {
            bg: "linear(135deg, teal.400 0%, teal.600 50%, cyan.500 100%)",
            hover: "linear(135deg, teal.500 0%, teal.700 50%, cyan.600 100%)",
            color: "white",
            shadow: "rgba(56, 178, 172, 0.4)",
            glowColor: "teal.400"
        },
        blue: {
            bg: "linear(135deg, blue.400 0%, blue.600 50%, indigo.500 100%)",
            hover: "linear(135deg, blue.500 0%, blue.700 50%, indigo.600 100%)",
            color: "white",
            shadow: "rgba(66, 153, 225, 0.4)",
            glowColor: "blue.400"
        },
        red: {
            bg: "linear(135deg, red.400 0%, red.600 50%, pink.500 100%)",
            hover: "linear(135deg, red.500 0%, red.700 50%, pink.600 100%)",
            color: "white",
            shadow: "rgba(245, 101, 101, 0.4)",
            glowColor: "red.400"
        },
        yellow: {
            bg: "linear(135deg, yellow.400 0%, orange.400 50%, red.400 100%)",
            hover: "linear(135deg, yellow.500 0%, orange.500 50%, red.500 100%)",
            color: "white",
            shadow: "rgba(237, 137, 54, 0.4)",
            glowColor: "yellow.400"
        },
        green: {
            bg: "linear(135deg, green.400 0%, green.500 50%, green.500 100%)",
            hover: "linear(135deg, green.500 0%, green.600 50%, green.600 100%)",
            color: "white",
            shadow: "rgba(72, 187, 120, 0.4)",
            glowColor: "green.400"
        },
        orange: {
            bg: "linear(135deg, orange.400 0%, orange.600 50%, red.500 100%)",
            hover: "linear(135deg, orange.500 0%, orange.700 50%, red.600 100%)",
            color: "white",
            shadow: "rgba(237, 137, 54, 0.4)",
            glowColor: "orange.400"
        },
        purple: {
            bg: "linear(135deg, purple.400 0%, purple.600 50%, pink.500 100%)",
            hover: "linear(135deg, purple.500 0%, purple.700 50%, pink.600 100%)",
            color: "white",
            shadow: "rgba(159, 122, 234, 0.4)",
            glowColor: "purple.400"
        }
    };

    const g = gradients[gradient];

    return (
        <MotionButton
            leftIcon={icon}
            variant={variant}
            size="md"
            fontWeight="bold"
            borderRadius="xl"
            px={8}
            py={6}
            position="relative"
            overflow="hidden"
            bgGradient={variant === "solid" ? g.bg : undefined}
            color={variant === "solid" ? g.color : g.hover}
            borderColor={variant === "outline" ? g.hover : undefined}
            borderWidth={variant === "outline" ? "2px" : undefined}
            boxShadow={variant === "solid" ? `0 8px 25px ${g.shadow}` : undefined}
            animation={isGlowing ? `${glow} 2s infinite` : undefined}
            _before={{
                content: '""',
                position: "absolute",
                top: 0, left: 0, right: 0, bottom: 0,
                background: `linear-gradient(
                    90deg,
                    transparent,
                    rgba(255,255,255,0.3),
                    transparent
                )`,
                backgroundSize: "200px 100%",
                animation: `${shimmer} 3s infinite`,
                pointerEvents: "none",
                opacity: 0,
                transition: "opacity 0.3s ease"
            }}
            _hover={{
                bgGradient: variant === "solid" ? g.hover : undefined,
                bg: variant === "outline" ? `${gradient}.50` : undefined,
                boxShadow: variant === "solid" 
                    ? `0 15px 35px ${g.shadow}, 0 5px 15px ${g.shadow}` 
                    : `0 8px 25px ${g.shadow}`,
                transform: "translateY(-3px) scale(1.02)",
                '&::before': { opacity: 1 }
            }}
            _active={{
                transform: "translateY(-1px) scale(0.98)",
                boxShadow: `0 5px 15px ${g.shadow}`
            }}
            whileTap={{ scale: 0.95 }}
            whileHover={{ scale: 1.02 }}
            transition={{ 
                duration: 0.3,
                type: "spring",
                stiffness: 300,
                damping: 20
            }}
            {...props}
        >
            {children}
        </MotionButton>
    );
};

export const SignInButton = (props) => (
    <BaseButton icon={<FaSignInAlt />} gradient="blue" {...props}>
        Log in
    </BaseButton>
);

export const SignUpButton = (props) => (
    <BaseButton icon={<FaUserPlus />} gradient="blue" isGlowing {...props}>
        Register
    </BaseButton>
);

export const SignOutButton = (props) => (
    <BaseButton icon={<FaSignOutAlt />} gradient="red" {...props}>
        Sign out
    </BaseButton>
);

export const AddIncomeButton = (props) => (
    <BaseButton icon={<FaPlusCircle />} gradient="green" isGlowing {...props}>
        Add Income
    </BaseButton>
);

export const AddExpenseButton = (props) => (
    <BaseButton icon={<FaPlusCircle />} gradient="red" {...props}>
        Add Expense
    </BaseButton>
);

export const AddBankAccountButton = (props) => (
    <BaseButton size="sm" icon={<FaUniversity />} gradient="orange" {...props}>
        Add Bank Account
    </BaseButton>
);

export const BankAccountButton = ({ name, onClick, onDelete, isSelected = false }) => {
    const bgGradient = useColorModeValue(
        isSelected 
            ? "linear(135deg, orange.400 0%, orange.600 50%, red.500 100%)"
            : "linear(135deg, gray.50 0%, white 50%, gray.100 100%)",
        isSelected
            ? "linear(135deg, orange.600 0%, orange.800 50%, red.700 100%)"
            : "linear(135deg, gray.700 0%, gray.600 50%, gray.800 100%)"
    );

    const hoverGradient = useColorModeValue(
        isSelected 
            ? "linear(135deg, orange.500 0%, orange.700 50%, red.600 100%)"
            : "linear(135deg, orange.100 0%, orange.200 50%, orange.300 100%)",
        isSelected
            ? "linear(135deg, orange.700 0%, orange.900 50%, red.800 100%)"
            : "linear(135deg, orange.600 0%, orange.700 50%, orange.800 100%)"
    );

    return (
        <Box position="relative" display="inline-block">
            <MotionButton
                leftIcon={<FaUniversity />}
                size="md"
                width="auto"
                minW="160px"
                height="60px"
                onClick={onClick}
                fontSize="sm"
                fontWeight="black"
                pr={14}
                borderRadius="2xl"
                bgGradient={bgGradient}
                color={isSelected ? "white" : useColorModeValue("gray.700", "gray.200")}
                border="3px solid"
                borderColor={isSelected ? "orange.400" : useColorModeValue("gray.300", "gray.600")}
                boxShadow={isSelected 
                    ? "0 10px 30px rgba(237, 137, 54, 0.4), 0 0 0 1px rgba(237, 137, 54, 0.1)" 
                    : "0 5px 15px rgba(0, 0, 0, 0.1)"
                }
                position="relative"
                overflow="hidden"
                animation={isSelected ? `${pulse} 3s infinite` : undefined}
                _before={{
                    content: '""',
                    position: "absolute",
                    top: 0, left: 0, right: 0, bottom: 0,
                    bgGradient: "linear(45deg, rgba(255,255,255,0.1) 0%, transparent 50%)",
                    pointerEvents: "none",
                    opacity: 0,
                    transition: "opacity 0.3s ease"
                }}
                _hover={{
                    bgGradient: hoverGradient,
                    color: isSelected ? "white" : "orange.700",
                    borderColor: "orange.400",
                    transform: "translateY(-3px) scale(1.05)",
                    boxShadow: "0 15px 40px rgba(237, 137, 54, 0.4), 0 0 0 2px rgba(237, 137, 54, 0.2)",
                    '&::before': { opacity: 1 }
                }}
                _active={{
                    transform: "translateY(-1px) scale(1.02)",
                    boxShadow: "0 8px 20px rgba(237, 137, 54, 0.3)"
                }}
                whileTap={{ scale: 0.95 }}
                whileHover={{ scale: 1.05 }}
                transition={{ 
                    duration: 0.3,
                    type: "spring",
                    stiffness: 300,
                    damping: 20
                }}
            >
                <Text isTruncated maxW="120px" fontWeight="black">
                    {name}
                </Text>
            </MotionButton>

            <IconButton
                icon={<CloseIcon fontSize="12px" />}
                size="sm"
                width="32px"
                height="32px"
                minW="unset"
                bgGradient="linear(135deg, red.400 0%, red.600 50%, pink.500 100%)"
                color="white"
                position="absolute"
                top="-6px"
                right="-6px"
                borderRadius="full"
                border="3px solid white"
                boxShadow="0 5px 15px rgba(245, 101, 101, 0.4)"
                _hover={{
                    bgGradient: "linear(135deg, red.500 0%, red.700 50%, pink.600 100%)",
                    transform: "scale(1.2) rotate(90deg)",
                    boxShadow: "0 8px 25px rgba(245, 101, 101, 0.6)"
                }}
                _active={{
                    transform: "scale(1.1) rotate(90deg)"
                }}
                onClick={(e) => {
                    e.stopPropagation();
                    if (onDelete) onDelete();
                }}
                aria-label={`Delete ${name}`}
                transition="all 0.3s cubic-bezier(0.4, 0, 0.2, 1)"
            />
        </Box>
    );
};

export default BaseButton;




