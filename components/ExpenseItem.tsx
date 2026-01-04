'use client';

import React from 'react';
import { Expense } from '@/types/expense';
import { formatCurrency, formatDate, CATEGORY_COLORS } from '@/utils/helpers';
import { Button } from './Button';

interface ExpenseItemProps {
  expense: Expense;
  onEdit: (expense: Expense) => void;
  onDelete: (id: string) => void;
}

export const ExpenseItem = ({ expense, onEdit, onDelete }: ExpenseItemProps) => {
  const categoryColor = CATEGORY_COLORS[expense.category];

  return (
    <div className="flex items-center justify-between p-4 bg-white border border-gray-200 rounded-lg hover:shadow-md transition-shadow">
      <div className="flex items-center gap-4 flex-1">
        <div
          className="w-12 h-12 rounded-full flex items-center justify-center text-white font-semibold"
          style={{ backgroundColor: categoryColor }}
        >
          {expense.category.charAt(0)}
        </div>

        <div className="flex-1 min-w-0">
          <h3 className="text-base font-semibold text-gray-900 truncate">
            {expense.description}
          </h3>
          <div className="flex items-center gap-3 mt-1">
            <span className="text-sm text-gray-600">{expense.category}</span>
            <span className="text-sm text-gray-400">•</span>
            <span className="text-sm text-gray-600">{formatDate(expense.date)}</span>
          </div>
        </div>

        <div className="text-right">
          <p className="text-lg font-bold text-gray-900">{formatCurrency(expense.amount)}</p>
        </div>
      </div>

      <div className="flex gap-2 ml-4">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => onEdit(expense)}
          aria-label="Edit expense"
        >
          <svg
            className="w-4 h-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
            />
          </svg>
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => onDelete(expense.id)}
          aria-label="Delete expense"
          className="text-red-600 hover:text-red-700 hover:bg-red-50"
        >
          <svg
            className="w-4 h-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
            />
          </svg>
        </Button>
      </div>
    </div>
  );
};
