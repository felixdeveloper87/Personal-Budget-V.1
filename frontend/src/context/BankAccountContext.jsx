import { createContext, useContext, useEffect, useState } from 'react';
import { AccountService, getAuthHeaders } from '../services/api';
import { useAuth } from './AuthContext';

const AccountContext = createContext();

export const AccountProvider = ({ children }) => {
    const [accounts, setAccounts] = useState([]);
    const { isAuthenticated } = useAuth();
    const deleteAccount = (accountId) => {
        setAccounts(prev => prev.filter(acc => acc.id !== accountId));
    };


    useEffect(() => {
        const fetchAccounts = async () => {
            try {
                const data = await AccountService.getAllAccounts();
                setAccounts(data);
            } catch (error) {
                console.error('Erro ao carregar contas:', error);
            }
        };

        if (isAuthenticated) {
            fetchAccounts();
        }
    }, [isAuthenticated]);

    const addAccount = (account) => {
        setAccounts(prev => [...prev, account]);
    };

    const addIncome = (accountId, value) => {
        setAccounts(prev =>
            prev.map(acc =>
                acc.id === accountId
                    ? {
                        ...acc,
                        incomes: Array.isArray(acc.incomes) ? [...acc.incomes, value] : [value],
                        balance: acc.balance + value,
                    }
                    : acc
            )
        );
    };

    const addExpense = (accountId, value) => {
        setAccounts(prev =>
            prev.map(acc =>
                acc.id === accountId
                    ? {
                        ...acc,
                        expenses: Array.isArray(acc.expenses) ? [...acc.expenses, value] : [value],
                        balance: acc.balance - value,
                    }
                    : acc
            )
        );
    };

    const refreshAccount = async (accountId) => {
        try {
            const response = await fetch(`http://localhost:8080/api/accounts/${accountId}`, {
                headers: getAuthHeaders()
            });

            if (!response.ok) {
                throw new Error(`Erro ${response.status}`);
            }

            const updated = await response.json();
            setAccounts(prev =>
                prev.map(acc =>
                    acc.id === updated.id
                        ? {
                            ...updated,
                            incomes: updated.incomes || [],
                            expenses: updated.expenses || [],
                        }
                        : acc
                )
            );
        } catch (error) {
            console.error('Erro ao atualizar conta:', error);
        }
    };

    return (
        <AccountContext.Provider value={{ accounts, setAccounts, addAccount, addIncome, addExpense, refreshAccount }}>
            {children}
        </AccountContext.Provider>
    );
};

export const useAccounts = () => useContext(AccountContext);
