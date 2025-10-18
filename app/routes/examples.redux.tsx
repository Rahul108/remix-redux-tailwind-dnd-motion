import { useState } from 'react';
import { Link } from '@remix-run/react';
import { motion } from 'framer-motion';
import { useAppDispatch, useAppSelector } from '~/store/hooks';
import { addItem, removeItem } from '~/store/slices/itemsSlice';

export default function ReduxExamples() {
  const dispatch = useAppDispatch();
  const items = useAppSelector((state) => state.items.items);
  const [newTitle, setNewTitle] = useState('');

  const handleAdd = () => {
    if (newTitle.trim()) {
      dispatch(addItem({
        id: Date.now().toString(),
        title: newTitle,
        description: 'New item description',
      }));
      setNewTitle('');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        <Link to="/" className="text-primary-600 hover:underline mb-6 inline-block">
          ← Back
        </Link>

        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-bold mb-8"
        >
          Redux Store Examples
        </motion.h1>

        <div className="space-y-8">
          <section className="card">
            <h2 className="text-2xl font-bold mb-4">Items List</h2>
            <p className="text-gray-600 mb-4">
              Manage items using Redux Toolkit for state management
            </p>

            <div className="flex gap-2 mb-6">
              <input
                type="text"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="Enter item title"
                className="flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                onKeyPress={(e) => e.key === 'Enter' && handleAdd()}
              />
              <button onClick={handleAdd} className="btn btn-primary">
                Add Item
              </button>
            </div>

            <div className="space-y-3">
              {items.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="flex items-center justify-between p-4 bg-white border rounded-lg"
                >
                  <div>
                    <h3 className="font-semibold">{item.title}</h3>
                    <p className="text-sm text-gray-600">{item.description}</p>
                  </div>
                  <button
                    onClick={() => dispatch(removeItem(item.id))}
                    className="btn btn-secondary text-red-600 hover:bg-red-50"
                  >
                    Remove
                  </button>
                </motion.div>
              ))}
            </div>
          </section>

          <section className="card bg-blue-50 border-blue-200">
            <h3 className="font-semibold mb-2">Redux Store State</h3>
            <pre className="text-xs bg-white p-4 rounded overflow-auto">
              {JSON.stringify({ items }, null, 2)}
            </pre>
          </section>
        </div>
      </div>
    </div>
  );
}
