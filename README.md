# Expense Tracker

A modern, professional expense tracking web application built with Next.js 14, TypeScript, and Tailwind CSS. Track your personal finances with an intuitive interface, powerful filtering, and insightful analytics.

## Features

- **Expense Management**
  - Add, edit, and delete expenses with validation
  - Categorize expenses (Food, Transportation, Entertainment, Shopping, Bills, Other)
  - Date-based expense tracking
  - Amount and description tracking

- **Dashboard & Analytics**
  - Real-time spending summaries
  - Monthly spending overview
  - Total transactions counter
  - Category breakdown with percentages
  - Visual charts (Pie chart and Bar chart)
  - Monthly spending trends

- **Search & Filter**
  - Search expenses by description or category
  - Filter by category
  - Filter by date range
  - Clear all filters option

- **Data Management**
  - LocalStorage persistence (no backend required)
  - CSV export functionality
  - Data persists across browser sessions

- **Modern UI/UX**
  - Clean, professional design
  - Fully responsive (mobile, tablet, desktop)
  - Smooth animations and transitions
  - Loading states
  - Form validation with error messages
  - Modal dialogs for add/edit operations

## Technology Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Charts:** Recharts
- **Date Utilities:** date-fns
- **State Management:** React Context API
- **Storage:** Browser LocalStorage

## Getting Started

### Prerequisites

- Node.js 18.17.0 or higher
- npm or yarn

### Installation

1. Clone the repository or navigate to the project directory:
```bash
cd expense-tracker-ai
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open your browser and navigate to:
```
http://localhost:3000
```

### Building for Production

To create an optimized production build:

```bash
npm run build
npm start
```

## Usage Guide

### Adding an Expense

1. Click the "Add Expense" button in the header
2. Fill in the form:
   - **Amount:** Enter the expense amount (must be greater than 0)
   - **Category:** Select from Food, Transportation, Entertainment, Shopping, Bills, or Other
   - **Description:** Brief description of the expense
   - **Date:** Select the date of the expense
3. Click "Add Expense" to save

### Viewing Expenses

Navigate to the **Expenses** tab to see all your expenses. Each expense shows:
- Category icon with color coding
- Description
- Category name
- Date
- Amount
- Edit and Delete buttons

### Filtering Expenses

Use the filter bar at the top of the Expenses list:
- **Search:** Type to search by description or category
- **Category:** Filter by specific category or view all
- **Start Date:** Set the beginning of date range
- **End Date:** Set the end of date range
- Click "Clear filters" to reset all filters

### Editing an Expense

1. Click the edit icon (pencil) on any expense
2. Modify the fields in the modal
3. Click "Update Expense" to save changes

### Deleting an Expense

1. Click the delete icon (trash) on any expense
2. Confirm the deletion in the dialog

### Dashboard

The **Dashboard** tab displays:
- **Total Expenses:** Sum of all expenses
- **This Month:** Current month's spending
- **Total Transactions:** Count of all expenses
- **Categories:** Number of unique categories used
- **Top Categories:** Bar chart showing spending by category

### Analytics

The **Analytics** tab provides:
- **Pie Chart:** Visual breakdown of spending by category
- **Bar Chart:** Monthly spending trends over the last 6 months

### Exporting Data

Click the "Export CSV" button in the header to download all expenses as a CSV file. The file includes:
- Date
- Category
- Description
- Amount

## Project Structure

```
expense-tracker-ai/
├── app/
│   ├── globals.css          # Global styles and Tailwind imports
│   ├── layout.tsx            # Root layout with providers
│   └── page.tsx              # Main application page
├── components/
│   ├── Button.tsx            # Reusable button component
│   ├── Card.tsx              # Card container component
│   ├── Dashboard.tsx         # Dashboard with summary cards
│   ├── ExpenseChart.tsx      # Charts for analytics
│   ├── ExpenseForm.tsx       # Form for add/edit expenses
│   ├── ExpenseItem.tsx       # Single expense item component
│   ├── ExpenseList.tsx       # List with filters
│   ├── Input.tsx             # Reusable input component
│   ├── Modal.tsx             # Modal dialog component
│   ├── Select.tsx            # Reusable select component
│   └── SummaryCard.tsx       # Summary card for dashboard
├── lib/
│   ├── ExpenseContext.tsx    # React Context for state management
│   └── storage.ts            # LocalStorage utilities
├── types/
│   └── expense.ts            # TypeScript type definitions
├── utils/
│   └── helpers.ts            # Utility functions
├── next.config.js            # Next.js configuration
├── tailwind.config.ts        # Tailwind CSS configuration
├── tsconfig.json             # TypeScript configuration
└── package.json              # Project dependencies
```

## Features in Detail

### Form Validation

All expense forms include real-time validation:
- Amount must be greater than 0
- Category must be selected
- Description is required
- Date is required
- Error messages appear on blur and submission

### Responsive Design

The application is fully responsive:
- **Mobile:** Single column layout, touch-friendly buttons
- **Tablet:** Two-column grid for cards
- **Desktop:** Multi-column layout with optimized spacing

### Data Persistence

All data is stored in browser LocalStorage:
- Automatic saving on add/edit/delete
- Data loads on application start
- No backend required
- Data persists across sessions

### Color Coding

Each category has a unique color:
- Food: Green
- Transportation: Blue
- Entertainment: Orange
- Shopping: Pink
- Bills: Purple
- Other: Gray

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Known Limitations

- Data is stored locally in the browser (not synced across devices)
- No user authentication
- No cloud backup
- Storage limited by browser LocalStorage limits (~5-10MB)

## Future Enhancements

Potential features for future versions:
- User authentication
- Cloud sync across devices
- Budget planning and alerts
- Recurring expenses
- Receipt photo uploads
- Multiple currency support
- Advanced reporting
- Data import functionality

## License

This project is open source and available for personal and commercial use.

## Support

For issues or questions, please check the application functionality by testing all features as described in the Usage Guide above.

---

Built with Next.js, TypeScript, and Tailwind CSS
