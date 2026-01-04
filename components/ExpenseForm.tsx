'use client';

import React, { useState, useEffect } from 'react';
import { ExpenseCategory, ExpenseFormData, Expense } from '@/types/expense';
import { EXPENSE_CATEGORIES, validateExpenseForm } from '@/utils/helpers';
import { Input } from './Input';
import { Select } from './Select';
import { Button } from './Button';
import { format } from 'date-fns';

interface ExpenseFormProps {
  onSubmit: (data: ExpenseFormData) => void;
  onCancel?: () => void;
  initialData?: Expense;
  submitLabel?: string;
}

export const ExpenseForm = ({
  onSubmit,
  onCancel,
  initialData,
  submitLabel = 'Add Expense',
}: ExpenseFormProps) => {
  const [formData, setFormData] = useState<ExpenseFormData>({
    amount: initialData?.amount.toString() || '',
    category: initialData?.category || 'Food',
    description: initialData?.description || '',
    date: initialData?.date || format(new Date(), 'yyyy-MM-dd'),
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setTouched((prev) => ({ ...prev, [name]: true }));
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
  };

  useEffect(() => {
    const validation = validateExpenseForm(
      formData.amount,
      formData.category,
      formData.description,
      formData.date
    );
    setErrors(validation.errors);
  }, [formData]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    setTouched({
      amount: true,
      category: true,
      description: true,
      date: true,
    });

    const validation = validateExpenseForm(
      formData.amount,
      formData.category,
      formData.description,
      formData.date
    );

    if (validation.isValid) {
      onSubmit(formData);
      if (!initialData) {
        setFormData({
          amount: '',
          category: 'Food',
          description: '',
          date: format(new Date(), 'yyyy-MM-dd'),
        });
        setTouched({});
      }
    }
  };

  const categoryOptions = [
    { value: '', label: 'Select a category' },
    ...EXPENSE_CATEGORIES.map((cat) => ({ value: cat, label: cat })),
  ];

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        label="Amount"
        type="number"
        name="amount"
        placeholder="0.00"
        step="0.01"
        min="0"
        value={formData.amount}
        onChange={handleChange}
        onBlur={handleBlur}
        error={touched.amount ? errors.amount : undefined}
      />

      <Select
        label="Category"
        name="category"
        value={formData.category}
        onChange={handleChange}
        options={categoryOptions}
        error={touched.category ? errors.category : undefined}
      />

      <Input
        label="Description"
        type="text"
        name="description"
        placeholder="e.g., Lunch at restaurant"
        value={formData.description}
        onChange={handleChange}
        onBlur={handleBlur}
        error={touched.description ? errors.description : undefined}
      />

      <Input
        label="Date"
        type="date"
        name="date"
        value={formData.date}
        onChange={handleChange}
        onBlur={handleBlur}
        error={touched.date ? errors.date : undefined}
      />

      <div className="flex gap-3 pt-4">
        <Button type="submit" className="flex-1">
          {submitLabel}
        </Button>
        {onCancel && (
          <Button type="button" variant="secondary" onClick={onCancel}>
            Cancel
          </Button>
        )}
      </div>
    </form>
  );
};
