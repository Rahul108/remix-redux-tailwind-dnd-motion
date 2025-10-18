import { Link } from '@remix-run/react';
import { motion } from 'framer-motion';

export default function Index() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-purple-50">
      <div className="container mx-auto px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            Remix Stack
          </h1>
          <p className="text-xl text-gray-600">
            Redux + Tailwind CSS + dnd-kit + Radix UI + Framer Motion
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          <ComponentCard
            title="Drag & Drop"
            description="Sortable lists and drag-drop boards"
            href="/examples/dnd"
            icon="🎯"
          />
          <ComponentCard
            title="UI Components"
            description="Radix UI with Framer Motion"
            href="/examples/ui"
            icon="🎨"
          />
          <ComponentCard
            title="Redux Store"
            description="State management examples"
            href="/examples/redux"
            icon="⚡"
          />
        </div>
      </div>
    </div>
  );
}

function ComponentCard({ title, description, href, icon }: { title: string; description: string; href: string; icon: string }) {
  return (
    <Link to={href}>
      <motion.div
        whileHover={{ scale: 1.05, y: -5 }}
        whileTap={{ scale: 0.95 }}
        className="card h-full cursor-pointer hover:shadow-xl transition-shadow"
      >
        <div className="text-4xl mb-4">{icon}</div>
        <h3 className="text-xl font-bold mb-2">{title}</h3>
        <p className="text-gray-600">{description}</p>
      </motion.div>
    </Link>
  );
}
