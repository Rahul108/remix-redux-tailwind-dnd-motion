import { useState } from 'react';
import { Link } from '@remix-run/react';
import { motion } from 'framer-motion';
import SortableList, { SortableItem } from '~/components/dnd/SortableList';
import DragDropBoard, { DraggableItem } from '~/components/dnd/DragDropBoard';

export default function DndExamples() {
  const [sortableItems, setSortableItems] = useState<SortableItem[]>([
    { id: '1', content: <ItemContent title="Item 1" desc="Drag to reorder" /> },
    { id: '2', content: <ItemContent title="Item 2" desc="Drag to reorder" /> },
    { id: '3', content: <ItemContent title="Item 3" desc="Drag to reorder" /> },
  ]);

  const [zones, setZones] = useState([
    {
      id: 'todo',
      label: 'To Do',
      items: [
        { id: 'task1', content: <DraggableItem id="task1"><TaskContent title="Task 1" /></DraggableItem> },
        { id: 'task2', content: <DraggableItem id="task2"><TaskContent title="Task 2" /></DraggableItem> },
      ],
    },
    {
      id: 'progress',
      label: 'In Progress',
      items: [
        { id: 'task3', content: <DraggableItem id="task3"><TaskContent title="Task 3" /></DraggableItem> },
      ],
    },
    {
      id: 'done',
      label: 'Done',
      items: [],
    },
  ]);

  const handleItemMove = (itemId: string, fromZone: string, toZone: string) => {
    setZones((prev) => {
      const newZones = [...prev];
      const fromIndex = newZones.findIndex((z) => z.id === fromZone);
      const toIndex = newZones.findIndex((z) => z.id === toZone);
      
      const item = newZones[fromIndex].items.find((i) => i.id === itemId);
      if (!item) return prev;
      
      newZones[fromIndex].items = newZones[fromIndex].items.filter((i) => i.id !== itemId);
      newZones[toIndex].items.push(item);
      
      return newZones;
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4 max-w-6xl">
        <Link to="/" className="text-primary-600 hover:underline mb-6 inline-block">
          ← Back
        </Link>

        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-bold mb-8"
        >
          Drag & Drop Examples
        </motion.h1>

        <div className="space-y-12">
          <section>
            <h2 className="text-2xl font-bold mb-4">Sortable List</h2>
            <p className="text-gray-600 mb-4">Drag items to reorder them vertically</p>
            <div className="max-w-md">
              <SortableList items={sortableItems} onReorder={setSortableItems} />
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">Drag & Drop Board</h2>
            <p className="text-gray-600 mb-4">Drag tasks between different zones</p>
            <DragDropBoard zones={zones} onItemMove={handleItemMove} />
          </section>
        </div>
      </div>
    </div>
  );
}

function ItemContent({ title, desc }: { title: string; desc: string }) {
  return (
    <div>
      <h4 className="font-semibold">{title}</h4>
      <p className="text-sm text-gray-600">{desc}</p>
    </div>
  );
}

function TaskContent({ title }: { title: string }) {
  return (
    <p className="font-medium">{title}</p>
  );
}
