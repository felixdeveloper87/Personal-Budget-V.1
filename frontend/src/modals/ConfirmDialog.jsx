// ConfirmDialog.jsx
import React, { useRef } from 'react';
import {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  ModalCloseButton,
  Button,
  Text,
  Box
} from '@chakra-ui/react';

export const ConfirmDialog = ({ isOpen, onClose, onConfirm, title, message }) => {
  const cancelRef = useRef();

  return (
    <Modal isOpen={isOpen} onClose={onClose} isCentered initialFocusRef={cancelRef}>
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
          bgGradient="linear(to-r, purple.500, red.500)" 
          color="white"
          borderTopRadius="xl"
          py={4}
        >
          {title}
        </Box>
        <ModalCloseButton color="white" />
        <ModalBody pt={6}>
          <Text>{message}</Text>
        </ModalBody>
        <ModalFooter bgGradient="linear(to-b, white, gray.50)" borderBottomRadius="xl">
          <Button 
            ref={cancelRef} 
            onClick={onClose} 
            variant="outline" 
            borderColor="gray.300"
            borderWidth="2px"
            borderRadius="lg"
            fontWeight="medium"
            px={6}
            _hover={{ 
              bg: "gray.50",
              borderColor: "gray.400",
              transform: "translateY(-1px)"
            }}
            mr={3}
          >
            Cancel
          </Button>
          <Button 
            bgGradient="linear(to-r, red.400, red.500)" 
            color="white"
            fontWeight="semibold"
            borderRadius="lg"
            px={6}
            boxShadow="0 4px 12px rgba(245, 101, 101, 0.3)"
            _hover={{ 
              bgGradient: "linear(to-r, red.500, red.600)", 
              boxShadow: "0 6px 20px rgba(245, 101, 101, 0.4)",
              transform: "translateY(-2px)"
            }}
            _active={{
              transform: "translateY(0px)",
              boxShadow: "0 2px 8px rgba(245, 101, 101, 0.3)"
            }}
            onClick={onConfirm}
          >
            Confirm
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
};
