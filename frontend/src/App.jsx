import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import AddExpenseModal from './modals/AddExpenseModal';
import AddIncomeModal from './modals/AddIncomeModal';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/account/:accountId/add-income" element={<AddIncomeModal />} />
      <Route path="/account/:accountId/add-expense" element={<AddExpenseModal />} />
    </Routes>

  );
}

export default App;
