# Expense Tracker UI

A React TypeScript frontend application for tracking personal expenses with authentication, categorization, and reporting features.

## Features

- User authentication (login/register)
- Expense management (create, read, update, delete)
- Category-based expense organization
- Visual reports and charts
- Monthly expense summaries
- Responsive design with Tailwind CSS

## Tech Stack

- **React 19** with TypeScript
- **React Router** for navigation
- **Tailwind CSS** for styling
- **Recharts** for data visualization
- **Axios** for API communication
- **Context API** for state management

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Backend API server running on `http://localhost:5204`

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd expense-tracker-ui
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The app will open at [http://localhost:3000](http://localhost:3000)

## API Configuration

The application connects to a backend API at `http://localhost:5204/api`. Update the `API_BASE_URL` in `src/services/api.ts` if your backend runs on a different port.

```typescript
const API_BASE_URL = 'http://localhost:5204/api';
```

## Demo Credentials

For testing purposes, you can use these dummy credentials:

**Test User 1:**
- Email: `john.doe@example.com`
- Password: `password123`

**Test User 2:**
- Email: `jane.smith@example.com`
- Password: `password123`

**Admin User:**
- Email: `admin@example.com`
- Password: `admin123`

*Note: These are placeholder credentials for development/testing only.*

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Charts.tsx      # Chart components for reports
│   ├── ExpenseForm.tsx # Form for adding/editing expenses
│   ├── ExpenseList.tsx # List view of expenses
│   └── Navbar.tsx      # Navigation component
├── context/            # React Context providers
│   └── AuthContext.tsx # Authentication state management
├── pages/              # Page components
│   ├── Dashboard.tsx   # Main dashboard page
│   ├── Login.tsx       # Login page
│   ├── Register.tsx    # Registration page
│   └── Reports.tsx     # Reports and analytics page
├── services/           # API service layer
│   └── api.ts          # Axios configuration and API calls
├── types/              # TypeScript type definitions
│   └── index.ts        # Interface definitions
└── App.tsx             # Main application component
```

## Available Scripts

### `npm start`
Runs the app in development mode at [http://localhost:3000](http://localhost:3000)

### `npm test`
Launches the test runner in interactive watch mode

### `npm run build`
Builds the app for production to the `build` folder

### `npm run eject`
**Warning: This is irreversible!** Ejects from Create React App configuration

## API Endpoints

The frontend communicates with these backend endpoints:

**Authentication:**
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration

**Expenses:**
- `GET /api/expense` - Get expenses (with optional filters)
- `POST /api/expense` - Create new expense
- `PUT /api/expense/:id` - Update expense
- `DELETE /api/expense/:id` - Delete expense
- `GET /api/expense/summary/category` - Category-wise summary
- `GET /api/expense/summary/monthly` - Monthly summary

**Categories:**
- `GET /api/category` - Get all categories

## Data Models

**User:**
```typescript
interface User {
  id: number;
  name: string;
  email: string;
}
```

**Expense:**
```typescript
interface Expense {
  id: number;
  amount: number;
  categoryId: number;
  categoryName: string;
  date: string;
  description: string;
}
```

**Category:**
```typescript
interface Category {
  id: number;
  name: string;
}
```

## Environment Variables

Create a `.env` file in the root directory for environment-specific configurations:

```env
REACT_APP_API_BASE_URL=http://localhost:5204/api
REACT_APP_APP_NAME=Expense Tracker
```

## Authentication

The app uses JWT tokens for authentication:
- Tokens are stored in localStorage
- Automatically attached to API requests via Axios interceptors
- AuthContext manages authentication state across components

## Styling

The application uses Tailwind CSS for styling:
- Responsive design principles
- Custom color scheme
- Form styling with @tailwindcss/forms plugin

## Testing

Run tests with:
```bash
npm test
```

Test files are located alongside components with `.test.tsx` extension.

## Deployment

1. Build the production version:
```bash
npm run build
```

2. Deploy the `build` folder to your hosting service

3. Ensure the backend API is accessible from your production domain

## Troubleshooting

**Common Issues:**

1. **API Connection Failed:**
   - Verify backend server is running on port 5204
   - Check CORS configuration on backend
   - Confirm API_BASE_URL in api.ts

2. **Authentication Issues:**
   - Clear localStorage and try logging in again
   - Check token expiration on backend

3. **Build Errors:**
   - Delete node_modules and package-lock.json
   - Run `npm install` again

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.