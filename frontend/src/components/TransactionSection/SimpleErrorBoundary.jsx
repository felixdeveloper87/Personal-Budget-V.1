import { Component } from 'react';
import { Box, Text } from '@chakra-ui/react';

export default class SimpleErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error('ErrorBoundary caught:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <Box px={2} h="220px" border="1px dashed red" borderRadius="md" display="flex" alignItems="center" justifyContent="center">
          <Text color="red.500">Erro ao renderizar transações</Text>
        </Box>
      );
    }
    return this.props.children;
  }
}
