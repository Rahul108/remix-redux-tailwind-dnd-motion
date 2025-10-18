import * as DropdownMenu from '@radix-ui/react-dropdown-menu';
import { motion } from 'framer-motion';

interface DropdownProps {
  trigger: React.ReactNode;
  items: Array<{
    label: string;
    onClick: () => void;
    variant?: 'default' | 'danger';
  }>;
}

export default function Dropdown({ trigger, items }: DropdownProps) {
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger asChild>
        {trigger}
      </DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content asChild>
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-lg shadow-lg border p-1 min-w-[180px] z-50"
          >
            {items.map((item, index) => (
              <DropdownMenu.Item
                key={index}
                onClick={item.onClick}
                className={`px-3 py-2 rounded cursor-pointer outline-none transition-colors ${
                  item.variant === 'danger'
                    ? 'hover:bg-red-50 text-red-600'
                    : 'hover:bg-gray-100'
                }`}
              >
                {item.label}
              </DropdownMenu.Item>
            ))}
          </motion.div>
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}
