import React, { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { StudentProvider } from './context/StudentContext';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import Toast from './components/Toast';

// Pages
import Dashboard from './pages/Dashboard';
import Students from './pages/Students';
import AddStudent from './pages/AddStudent';
import EditStudent from './pages/EditStudent';
import StudentDetails from './pages/StudentDetails';

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <BrowserRouter>
      <StudentProvider>
        <div className="flex h-screen w-screen bg-slate-50 overflow-hidden font-sans">
          {/* Sidebar */}
          <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

          {/* Main Content Area */}
          <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
            {/* Navbar */}
            <Navbar onMenuClick={() => setSidebarOpen(true)} />

            {/* Scrollable Page Wrapper */}
            <main className="flex-1 overflow-y-auto bg-slate-50/50">
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/students" element={<Students />} />
                <Route path="/add" element={<AddStudent />} />
                <Route path="/edit/:id" element={<EditStudent />} />
                <Route path="/student/:id" element={<StudentDetails />} />
                <Route path="*" element={<Dashboard />} />
              </Routes>
            </main>
          </div>

          {/* Toast notifications */}
          <Toast />
        </div>
      </StudentProvider>
    </BrowserRouter>
  );
}

export default App;
