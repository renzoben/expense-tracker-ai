'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Expense, ExpenseFormData } from '@/types/expense';
import { storage } from '@/lib/storage';
import { generateId } from '@/utils/helpers';

interface ExpenseContextType {
  expenses: Expense[];
  addExpense: (data: ExpenseFormData) => void;
  updateExpense: (id: string, data: Partial<ExpenseFormData>) => void;
  deleteExpense: (id: string) => void;
  isLoading: boolean;
}

const ExpenseContext = createContext<ExpenseContextType | undefined>(undefined);

export const ExpenseProvider = ({ children }: { children: ReactNode }) => {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadedExpenses = storage.getExpenses();
    setExpenses(loadedExpenses);
    setIsLoading(false);
  }, []);

  const addExpense = (data: ExpenseFormData) => {
    const newExpense: Expense = {
      id: generateId(),
      amount: parseFloat(data.amount),
      category: data.category,
      description: data.description,
      date: data.date,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    const updatedExpenses = storage.addExpense(newExpense);
    setExpenses(updatedExpenses);
  };

  const updateExpense = (id: string, data: Partial<ExpenseFormData>) => {
    const updates: Partial<Expense> = {
      ...(data.amount && { amount: parseFloat(data.amount) }),
      ...(data.category && { category: data.category }),
      ...(data.description && { description: data.description }),
      ...(data.date && { date: data.date }),
    };

    const updatedExpenses = storage.updateExpense(id, updates);
    setExpenses(updatedExpenses);
  };

  const deleteExpense = (id: string) => {
    const updatedExpenses = storage.deleteExpense(id);
    setExpenses(updatedExpenses);
  };

  return (
    <ExpenseContext.Provider
      value={{
        expenses,
        addExpense,
        updateExpense,
        deleteExpense,
        isLoading,
      }}
    >
      {children}
    </ExpenseContext.Provider>
  );
};

export const useExpenses = () => {
  const context = useContext(ExpenseContext);
  if (context === undefined) {
    throw new Error('useExpenses must be used within an ExpenseProvider');
  }
  return context;
};
