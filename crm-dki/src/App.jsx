import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Dashboard from './pages/Dashboard';
import CreateEmployee from './pages/Employees/CreateEmployee';
import EmployeeList from './pages/Employees/EmployeeList';
import EmployeeDocuments from './pages/Employees/EmployeeDocuments';
import LoginDetails from './pages/Employees/LoginDetails';
import ChangePassword from './pages/Employees/ChangePassword';
import Clients from './pages/Clients/Clients';
import ClientDetails from './pages/Clients/ClientDetails';
import ClientEdit from './pages/Clients/ClientEdit';
import ClientAddRemove from './pages/Clients/ClientAddRemove';
import ClientRating from './pages/Clients/ClientRating';

import Accounts from './pages/Accounts/Accounts';
import MarketingProfit from './pages/Accounts/MarketingProfit';
import ExpensesUpdate from './pages/Accounts/ExpensesUpdate';
import InvoiceUpdate from './pages/Accounts/InvoiceUpdate';
import CompanyDocuments from './pages/Accounts/CompanyDocuments';
import Payments from './pages/Accounts/Payments';
import ClientPayments from './pages/Accounts/ClientPayments';
import Outstanding from './pages/Accounts/Outstanding';
import ProfitLoss from './pages/Accounts/ProfitLoss';

import Login from './pages/Auth/Login';
import Signup from './pages/Auth/Signup';

import EmployeeBlock from './pages/Employees/EmployeeBlock';
import EmployeeEdit from './pages/Employees/EmployeeEdit';
import Departments from './pages/Departments/Departments';
import Employees from './pages/Employees/Employees';

import Documents from './pages/Documents/Documents';
import CompanyDocument from './pages/Documents/CompanyDocument';
import OtherDocument from './pages/Documents/OtherDocument';

import Campaigns from './pages/Campaigns/Campaigns';
import RunningCampaign from './pages/Campaigns/RunningCampaign';
import CompleteCampaign from './pages/Campaigns/CompleteCampaign';
import CampaignStatus from './pages/Campaigns/CampaignStatus';

import OwnMedia from './pages/OwnMedia/OwnMedia';
import UploadMedia from './pages/OwnMedia/UploadMedia';
import UpdateBooking from './pages/OwnMedia/UpdateBooking';
import ManageMedia from './pages/OwnMedia/ManageMedia';

import Salary from './pages/Salary/Salary';
import UpdateAttendance from './pages/Salary/UpdateAttendance';
import EmployeeLeave from './pages/Salary/EmployeeLeave';
import Overtime from './pages/Salary/Overtime';
import CalculateSalary from './pages/Salary/CalculateSalary';

import { ThemeProvider } from './contexts/ThemeContext';
import { BrandingProvider } from './contexts/BrandingContext';
import Settings from './pages/Settings/Settings';

function App() {
  return (
    <ThemeProvider>
      <BrandingProvider>
        <ToastContainer position="top-right" autoClose={3000} />
        <Routes>
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />

          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/employees" element={<Employees />} />
          <Route path="/employees/create" element={<CreateEmployee />} />
          <Route path="/employees/list" element={<EmployeeList />} />
          <Route path="/employees/documents" element={<EmployeeDocuments />} />
          <Route path="/employees/login-details" element={<LoginDetails />} />
          <Route path="/employees/change-password" element={<ChangePassword />} />
          <Route path="/employees/block" element={<EmployeeBlock />} />
          <Route path="/employees/edit" element={<EmployeeEdit />} />
          <Route path="/clients" element={<Clients />} />
          <Route path="/clients/details" element={<ClientDetails />} />
          <Route path="/clients/edit" element={<ClientEdit />} />
          <Route path="/clients/manage" element={<ClientAddRemove />} />
          <Route path="/clients/feedback" element={<ClientRating />} />

          <Route path="/accounts" element={<Accounts />} />
          <Route path="/accounts/marketing" element={<MarketingProfit />} />
          <Route path="/accounts/expenses" element={<ExpensesUpdate />} />
          <Route path="/accounts/invoices" element={<InvoiceUpdate />} />
          <Route path="/accounts/documents" element={<CompanyDocuments />} />
          <Route path="/accounts/payments" element={<Payments />} />
          <Route path="/accounts/client-payments" element={<ClientPayments />} />
          <Route path="/accounts/outstanding" element={<Outstanding />} />
          <Route path="/accounts/profit-loss" element={<ProfitLoss />} />


          <Route path="/departments" element={<Departments />} />

          <Route path="/documents" element={<Documents />} />
          <Route path="/documents/company" element={<CompanyDocument />} />
          <Route path="/documents/other" element={<OtherDocument />} />

          <Route path="/campaigns" element={<Campaigns />} />
          <Route path="/campaigns/running" element={<RunningCampaign />} />
          <Route path="/campaigns/complete" element={<CompleteCampaign />} />
          <Route path="/campaigns/status" element={<CampaignStatus />} />

          <Route path="/own-media" element={<OwnMedia />} />
          <Route path="/own-media/upload" element={<UploadMedia />} />
          <Route path="/own-media/update-booking" element={<UpdateBooking />} />
          <Route path="/own-media/manage" element={<ManageMedia />} />

          <Route path="/salary" element={<Salary />} />
          <Route path="/salary/attendance" element={<UpdateAttendance />} />
          <Route path="/salary/leaves" element={<EmployeeLeave />} />
          <Route path="/salary/ot" element={<Overtime />} />
          <Route path="/salary/calculate" element={<CalculateSalary />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </BrandingProvider>
    </ThemeProvider>
  );
}

export default App;
