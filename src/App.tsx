/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { ToastProvider } from './components/Toast';
import Dashboard from './pages/Dashboard';
import Employees from './pages/Employees';
import Billing from './pages/Billing';
import Endorsements from './pages/Endorsements';
import Documents from './pages/Documents';
import Policies from './pages/Policies';
import Claims from './pages/Claims';
import Analytics from './pages/Analytics';
import Security from './pages/Security';
import Settings from './pages/Settings';
import Support from './pages/Support';

export default function App() {
  return (
    <Router>
      <ToastProvider>
        <div className="flex min-h-screen bg-background-light">
          <Sidebar />
          <div className="flex-1 flex flex-col min-w-0">
            <Header />
            <main className="flex-1 p-8 overflow-y-auto">
              <div className="max-w-7xl mx-auto">
                <Routes>
                  <Route path="/" element={<Dashboard />} />
                  <Route path="/policies" element={<Policies />} />
                  <Route path="/employees" element={<Employees />} />
                  <Route path="/endorsements" element={<Endorsements />} />
                  <Route path="/billing" element={<Billing />} />
                  <Route path="/documents" element={<Documents />} />
                  <Route path="/claims" element={<Claims />} />
                  <Route path="/analytics" element={<Analytics />} />
                  <Route path="/security" element={<Security />} />
                  <Route path="/settings" element={<Settings />} />
                  <Route path="/support" element={<Support />} />
                </Routes>
              </div>
            </main>
          </div>
        </div>
      </ToastProvider>
    </Router>
  );
}


