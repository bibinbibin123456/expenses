import { useState, useEffect } from 'react';
import axios from 'axios';
import ExpenseForm from './components/ExpenseForm';
import ExpenseList from './components/ExpenseList';
import './App.css';


function App() {
  const [expenses, setExpenses] = useState([]);
  const [editingExpense, setEditingExpense] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const fetchExpenses = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/expenses');
      setExpenses(response.data);
    } catch (error) {
      console.error('Error fetching expenses:', error);
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchExpenses();
  }, []);

  const handleSave = () => {
    fetchExpenses();
    setEditingExpense(null);
    setShowForm(false);
  };

  const handleEdit = (expense) => {
    setEditingExpense(expense);
    setShowForm(true);
  };

  const handleCancel = () => {
    setEditingExpense(null);
    setShowForm(false);
  };

  return (
    <div className="app">
      <h1>Expense Tracker</h1>
      <button onClick={() => setShowForm(true)}>Add Expense</button>
      {showForm && (
        <ExpenseForm
          expense={editingExpense}
          onSave={handleSave}
          onCancel={handleCancel}
        />
      )}
      <ExpenseList
        expenses={expenses}
        onEdit={handleEdit}
        onDelete={fetchExpenses}
      />
    </div>
  );
}

export default App;
