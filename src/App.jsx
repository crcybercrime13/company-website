/**
 * Root App Component
 * Wraps the application in React Router for global navigation.
 */
import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import AppRoutes from './routes/AppRoutes';
import './index.css';

import { AdminProvider } from './admin/context/AdminContext';

function App() {
  return (
    <AdminProvider>
      <Router>
        <AppRoutes />
      </Router>
    </AdminProvider>
  );
}

export default App;
