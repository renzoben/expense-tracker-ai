'use client';

import React, { useState, useMemo } from 'react';
import { Expense, ExpenseCategory, ExpenseFilters } from '@/types/expense';
import { filterExpenses, EXPENSE_CATEGORIES } from '@/utils/helpers';
import { ExpenseItem } from './ExpenseItem';
import { Input } from './Input';
import { Select } from './Select';
import { format } from 'date-fns';

interface ExpenseListProps {
  expenses: Expense[];
  onEdit: (expense: Expense) => void;
  onDelete: (id: string) => void;
}

export const ExpenseList = ({ expenses, onEdit, onDelete }: ExpenseListProps) => {
  const [filters, setFilters] = useState<ExpenseFilters>({
    category: 'All',
    startDate: '',
    endDate: '',
    searchTerm: '',
  });

  const filteredExpenses = useMemo(() => {
    return filterExpenses(expenses, filters);
  }, [expenses, filters]);

  const handleFilterChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  const clearFilters = () => {
    setFilters({
      category: 'All',
      startDate: '',
      endDate: '',
      searchTerm: '',
    });
  };

  const categoryOptions = [
    { value: 'All', label: 'All Categories' },
    ...EXPENSE_CATEGORIES.map((cat) => ({ value: cat, label: cat })),
  ];

  const hasActiveFilters =
    filters.category !== 'All' ||
    filters.startDate ||
    filters.endDate ||
    filters.searchTerm;

  return (
    <div className="space-y-6">
      <div className="bg-white p-4 rounded-lg shadow-md">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Input
            type="text"
            name="searchTerm"
            placeholder="Search expenses..."
            value={filters.searchTerm}
            onChange={handleFilterChange}
          />

          <Select
            name="category"
            value={filters.category}
            onChange={handleFilterChange}
            options={categoryOptions}
          />

          <Input
            type="date"
            name="startDate"
            placeholder="Start date"
            value={filters.startDate}
            onChange={handleFilterChange}
          />

          <Input
            type="date"
            name="endDate"
            placeholder="End date"
            value={filters.endDate}
            onChange={handleFilterChange}
          />
        </div>

        {hasActiveFilters && (
          <div className="mt-4 flex items-center justify-between">
            <p className="text-sm text-gray-600">
              Showing {filteredExpenses.length} of {expenses.length} expenses
            </p>
            <button
              onClick={clearFilters}
              className="text-sm text-primary-600 hover:text-primary-700 font-medium"
            >
              Clear filters
            </button>
          </div>
        )}
      </div>

      <div className="space-y-3">
        {filteredExpenses.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-lg shadow-md">
            <svg
              className="mx-auto h-12 w-12 text-gray-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"
              />
            </svg>
            <h3 className="mt-2 text-sm font-medium text-gray-900">No expenses found</h3>
            <p className="mt-1 text-sm text-gray-500">
              {hasActiveFilters
                ? 'Try adjusting your filters'
                : 'Get started by adding a new expense'}
            </p>
          </div>
        ) : (
          filteredExpenses.map((expense) => (
            <ExpenseItem
              key={expense.id}
              expense={expense}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))
        )}
      </div>
    </div>
  );
};
