import { useState } from 'react';
import { Link } from '@remix-run/react';
import { motion } from 'framer-motion';
import Modal from '~/components/ui/Modal';
import Dropdown from '~/components/ui/Dropdown';
import TabsComponent from '~/components/ui/Tabs';
import Toggle from '~/components/ui/Toggle';

export default function UIExamples() {
  const [modalOpen, setModalOpen] = useState(false);
  const [toggle1, setToggle1] = useState(false);
  const [toggle2, setToggle2] = useState(true);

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
          UI Components
        </motion.h1>

        <div className="space-y-8">
          <section className="card">
            <h2 className="text-2xl font-bold mb-4">Modal Dialog</h2>
            <button onClick={() => setModalOpen(true)} className="btn btn-primary">
              Open Modal
            </button>
            <Modal open={modalOpen} onOpenChange={setModalOpen} title="Example Modal">
              <p className="text-gray-700">
                This is a modal dialog built with Radix UI and animated with Framer Motion.
              </p>
            </Modal>
          </section>

          <section className="card">
            <h2 className="text-2xl font-bold mb-4">Dropdown Menu</h2>
            <Dropdown
              trigger={<button className="btn btn-primary">Actions</button>}
              items={[
                { label: 'Edit', onClick: () => alert('Edit clicked') },
                { label: 'Duplicate', onClick: () => alert('Duplicate clicked') },
                { label: 'Delete', onClick: () => alert('Delete clicked'), variant: 'danger' },
              ]}
            />
          </section>

          <section className="card">
            <h2 className="text-2xl font-bold mb-4">Tabs</h2>
            <TabsComponent
              tabs={[
                {
                  value: 'tab1',
                  label: 'Overview',
                  content: <div className="p-4 bg-gray-50 rounded">Overview content goes here</div>,
                },
                {
                  value: 'tab2',
                  label: 'Details',
                  content: <div className="p-4 bg-gray-50 rounded">Details content goes here</div>,
                },
                {
                  value: 'tab3',
                  label: 'Settings',
                  content: <div className="p-4 bg-gray-50 rounded">Settings content goes here</div>,
                },
              ]}
            />
          </section>

          <section className="card">
            <h2 className="text-2xl font-bold mb-4">Toggle Switches</h2>
            <div className="space-y-4">
              <Toggle checked={toggle1} onCheckedChange={setToggle1} label="Enable notifications" />
              <Toggle checked={toggle2} onCheckedChange={setToggle2} label="Dark mode" />
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
