export const USER = {
  name: 'Alex M.',
  avatar: 'AM',
  email: 'alex@zorvyn.io',
  joinDate: 'Jan 2023',
}

export const BRAND = {
  name: 'Zorvyn',
  tagline: 'Finance',
  logo: 'Z',
}

export const CATEGORIES = [
  { id: 'housing',       label: 'Housing',       icon: '🏠', color: '#2563EB' },
  { id: 'food',          label: 'Food',           icon: '🍔', color: '#10B981' },
  { id: 'transport',     label: 'Transport',      icon: '🚗', color: '#F59E0B' },
  { id: 'shopping',      label: 'Shopping',       icon: '🛍️', color: '#F43F5E' },
  { id: 'health',        label: 'Health',         icon: '❤️', color: '#8B5CF6' },
  { id: 'utilities',     label: 'Utilities',      icon: '⚡', color: '#06B6D4' },
  { id: 'entertainment', label: 'Entertainment',  icon: '🎬', color: '#EC4899' },
  { id: 'salary',        label: 'Salary',         icon: '💼', color: '#10B981' },
  { id: 'freelance',     label: 'Freelance',      icon: '💻', color: '#34D399' },
  { id: 'investment',    label: 'Investment',     icon: '📈', color: '#F59E0B' },
  { id: 'others',        label: 'Others',         icon: '📦', color: '#64748B' },
]

export const SEED_TRANSACTIONS = [
  { id: 't001', date: '2023-10-31', description: 'Amazon Purchase',    category: 'shopping',      amount: -85.00,   type: 'expense' },
  { id: 't002', date: '2023-10-30', description: 'Cafe Nero',          category: 'food',          amount: -12.50,   type: 'expense' },
  { id: 't003', date: '2023-10-29', description: 'Remote Corp Salary', category: 'salary',        amount: 2500.00,  type: 'income'  },
  { id: 't004', date: '2023-10-28', description: 'Uber Ride',          category: 'transport',     amount: -18.75,   type: 'expense' },
  { id: 't005', date: '2023-10-27', description: 'Netflix',            category: 'entertainment', amount: -15.99,   type: 'expense' },
  { id: 't006', date: '2023-10-26', description: 'Gym Membership',     category: 'health',        amount: -49.00,   type: 'expense' },
  { id: 't007', date: '2023-10-25', description: 'Electricity Bill',   category: 'utilities',     amount: -95.00,   type: 'expense' },
  { id: 't008', date: '2023-10-24', description: 'Freelance Project',  category: 'freelance',     amount: 650.00,   type: 'income'  },
  { id: 't009', date: '2023-10-23', description: 'Grocery Store',      category: 'food',          amount: -134.20,  type: 'expense' },
  { id: 't010', date: '2023-10-22', description: 'Rent Payment',       category: 'housing',       amount: -1200.00, type: 'expense' },
  { id: 't011', date: '2023-10-20', description: 'Spotify',            category: 'entertainment', amount: -9.99,    type: 'expense' },
  { id: 't012', date: '2023-10-18', description: 'Pharmacy',           category: 'health',        amount: -32.50,   type: 'expense' },
  { id: 't013', date: '2023-10-15', description: 'Stock Dividend',     category: 'investment',    amount: 125.00,   type: 'income'  },
  { id: 't014', date: '2023-10-14', description: 'Pizza Hut',          category: 'food',          amount: -28.00,   type: 'expense' },
  { id: 't015', date: '2023-10-12', description: 'Bus Pass',           category: 'transport',     amount: -45.00,   type: 'expense' },
  { id: 't016', date: '2023-10-10', description: 'Zara',               category: 'shopping',      amount: -120.00,  type: 'expense' },
  { id: 't017', date: '2023-10-08', description: 'Freelance Design',   category: 'freelance',     amount: 480.00,   type: 'income'  },
  { id: 't018', date: '2023-10-05', description: 'Water Bill',         category: 'utilities',     amount: -38.00,   type: 'expense' },
  { id: 't019', date: '2023-10-03', description: "McDonald's",         category: 'food',          amount: -9.80,    type: 'expense' },
  { id: 't020', date: '2023-10-01', description: 'Apple iCloud',       category: 'utilities',     amount: -2.99,    type: 'expense' },
  { id: 't021', date: '2023-09-30', description: 'Remote Corp Salary', category: 'salary',        amount: 2500.00,  type: 'income'  },
  { id: 't022', date: '2023-09-28', description: 'Rent Payment',       category: 'housing',       amount: -1200.00, type: 'expense' },
  { id: 't023', date: '2023-09-25', description: 'Grocery Store',      category: 'food',          amount: -98.50,   type: 'expense' },
  { id: 't024', date: '2023-09-22', description: 'Freelance Project',  category: 'freelance',     amount: 320.00,   type: 'income'  },
  { id: 't025', date: '2023-09-20', description: 'Nike Store',         category: 'shopping',      amount: -145.00,  type: 'expense' },
  { id: 't026', date: '2023-09-18', description: 'Electricity Bill',   category: 'utilities',     amount: -88.00,   type: 'expense' },
  { id: 't027', date: '2023-09-15', description: 'Doctor Visit',       category: 'health',        amount: -75.00,   type: 'expense' },
  { id: 't028', date: '2023-09-12', description: 'Uber Rides',         category: 'transport',     amount: -32.00,   type: 'expense' },
  { id: 't029', date: '2023-09-10', description: 'Stock Dividend',     category: 'investment',    amount: 95.00,    type: 'income'  },
  { id: 't030', date: '2023-09-05', description: 'Cinema Tickets',     category: 'entertainment', amount: -24.00,   type: 'expense' },
  { id: 't031', date: '2023-08-31', description: 'Remote Corp Salary', category: 'salary',        amount: 2500.00,  type: 'income'  },
  { id: 't032', date: '2023-08-28', description: 'Rent Payment',       category: 'housing',       amount: -1200.00, type: 'expense' },
  { id: 't033', date: '2023-08-20', description: 'Freelance Project',  category: 'freelance',     amount: 750.00,   type: 'income'  },
  { id: 't034', date: '2023-08-15', description: 'Grocery Store',      category: 'food',          amount: -112.30,  type: 'expense' },
  { id: 't035', date: '2023-08-10', description: 'Stock Dividend',     category: 'investment',    amount: 110.00,   type: 'income'  },
  { id: 't036', date: '2023-08-05', description: 'Shopping Mall',      category: 'shopping',      amount: -200.00,  type: 'expense' },
]

export const SEED_GOALS = [
  { id: 'g001', title: 'Emergency Fund', target: 10000, current: 6500, deadline: '2024-03-01', icon: '🛡️', color: '#2563EB' },
  { id: 'g002', title: 'MacBook Pro',    target: 2500,  current: 1800, deadline: '2023-12-25', icon: '💻', color: '#10B981' },
  { id: 'g003', title: 'Vacation Fund',  target: 3000,  current: 450,  deadline: '2024-06-01', icon: '✈️', color: '#F59E0B' },
]

export const CURRENCIES = {
  USD: { symbol: '$', label: 'USD', rate: 1 },
  INR: { symbol: '₹', label: 'INR', rate: 83.5 },
}