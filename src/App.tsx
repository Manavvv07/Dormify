import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Header } from './components/layout/Header';
import { Home } from './pages/Home';
import { Search } from './pages/Search';
import { Dashboard } from './pages/Dashboard';
import { Community } from './pages/Community';
import { PropertyDetails } from './pages/PropertyDetails';
import { LoginPage } from './pages/LoginPage';     // Import
import { SignUpPage } from './pages/SignUpPage'; // Import

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50 dark:bg-slate-900 transition-colors duration-200">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/search" element={<Search />} />
            <Route path="/property/:id" element={<PropertyDetails />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/community" element={<Community />} />
            <Route path="/login" element={<LoginPage />} /> {/* Add route */}
            <Route path="/signup" element={<SignUpPage />} /> {/* Add route */}
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;