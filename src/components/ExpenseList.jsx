import axios from 'axios';

const ExpenseList = ({ expenses, onEdit, onDelete }) => {
  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/expenses/${id}`);
      onDelete();
    } catch (error) {
      console.error('Error deleting expense:', error);
    }
  };

  return (
    <div className="expense-list">
      <h2>Your Expenses</h2>
      {expenses.length === 0 ? (
        <p>No expenses found.</p>
      ) : (
        <ul>
          {expenses.map((expense) => (
            <li key={expense._id}>
              <div className="expense-info">
                <h3>{expense.title}</h3>
                <p className="amount">Amount: ${expense.amount}</p>
                <p className="category">{expense.category}</p>
                <p>Date: {new Date(expense.date).toLocaleDateString()}</p>
              </div>
              <div className="actions">
                <button onClick={() => onEdit(expense)}>Edit</button>
                <button onClick={() => handleDelete(expense._id)}>Delete</button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default ExpenseList;