import { Routes, Route } from 'react-router-dom'
import MainLayout from '../layouts/MainLayout'
import Dashboard from '../pages/Dashboard'
import Profile from '../pages/Profile'
import Login from '../pages/auth/Login'
import ProtectedRoute from './ProtectedRoute'
import Register from '../pages/auth/Register'
import TransactionCreate from '../pages/transactions/TransactionCreate'
import TransactionList from '../pages/transactions/TransactionList'
import TransactionEdit from '../pages/transactions/TransactionEdit'
import BudgetList from '../pages/budget/BudgeteList'
import BudgetCreate from '../pages/budget/BudgetCreate'
import BudgetEdit from '../pages/budget/BudgetEdit'

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/register" element={< Register />} />
      <Route path="/login" element={<Login />} />

      <Route element={<MainLayout />}>
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />
        <Route
          path="/transaction"
          element={
            <ProtectedRoute>
              <TransactionCreate />
            </ProtectedRoute>
          }
        />

        <Route
          path="/transaction-list"
          element={
            <ProtectedRoute>
              <TransactionList />
            </ProtectedRoute>
          }
        />

        <Route
          path="/transaction/:id/edit"
          element={
            <ProtectedRoute>
              <TransactionEdit />
            </ProtectedRoute>
          }
        />

        <Route
          path="/budget-list"
          element={
            <ProtectedRoute>
              <BudgetList />
            </ProtectedRoute>
          }
        />

        <Route
          path="/budget"
          element={
            <ProtectedRoute>
              <BudgetCreate />
            </ProtectedRoute>
          }
        />

        <Route
          path="/budget/:id/edit"
          element={
            <ProtectedRoute>
              <BudgetEdit />
            </ProtectedRoute>
          }
        />
      </Route>

    </Routes>
  )
}

export default AppRoutes
