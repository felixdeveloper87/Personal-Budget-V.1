import React, { useState } from 'react';
import { HStack, useDisclosure, useToast } from '@chakra-ui/react';
import { useAccounts } from '../context/BankAccountContext';
import { BankAccountButton, AddBankAccountButton } from './CustomButtons';
import AddAccountModal from '../modals/AddAccountModal';
import { ConfirmDialog } from '../modals/ConfirmDialog';
import { AccountService } from '../services/api';

export default function AccountSection({ selectedAccount, setSelectedAccount }) {
    const { accounts, setAccounts } = useAccounts();
    const [accountToDelete, setAccountToDelete] = useState(null);
    const [isConfirmOpen, setIsConfirmOpen] = useState(false);
    const { isOpen, onOpen, onClose } = useDisclosure();
    const toast = useToast();
    
    // Função para toggle da conta selecionada
    const handleAccountClick = (account) => {
        if (selectedAccount?.id === account.id) {
            // Se clicar na mesma conta, esconde o conteúdo
            setSelectedAccount(null);
        } else {
            // Se clicar em outra conta, seleciona ela
            setSelectedAccount(account);
        }
    };
    
    const handleDeleteAccount = async () => {
        if (!accountToDelete) return;
        try {
            await AccountService.deleteAccount(accountToDelete.id);
            setAccounts(prev => prev.filter(acc => acc.id !== accountToDelete.id));
            if (selectedAccount?.id === accountToDelete.id) {
                setSelectedAccount(null);
            }
            toast({
                title: 'Account deleted',
                description: `"${accountToDelete.name}" has been successfully removed.`,
                status: 'success',
                duration: 3000,
                isClosable: true,
                position: "top"
            });
        } catch (error) {
            toast({
                title: 'Error',
                description: 'Failed to delete account.',
                status: 'error',
                duration: 3000,
                isClosable: true,
                position: "top"
            });
        } finally {
            setIsConfirmOpen(false);
            setAccountToDelete(null);
        }
    };

    return (
        <>
            <AddBankAccountButton onClick={onOpen} />
            <HStack spacing={4} mt={6} flexWrap="wrap" justify="flex-start">
                {accounts.map(account => (
                    <BankAccountButton
                        key={account.id}
                        name={account.name}
                        isSelected={selectedAccount?.id === account.id}
                        onClick={() => handleAccountClick(account)} 
                        onDelete={() => {
                            setAccountToDelete(account);
                            setIsConfirmOpen(true);
                        }}
                    />
                ))}
            </HStack>

            <AddAccountModal isOpen={isOpen} onClose={onClose} />
            <ConfirmDialog
                isOpen={isConfirmOpen}
                onClose={() => setIsConfirmOpen(false)}
                onConfirm={handleDeleteAccount}
                title="Delete Account"
                message={`Are you sure you want to delete the account "${accountToDelete?.name}"?`}
            />
        </>
    );
}