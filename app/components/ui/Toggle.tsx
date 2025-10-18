import * as Switch from '@radix-ui/react-switch';
import { motion } from 'framer-motion';

interface ToggleProps {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  label?: string;
}

export default function Toggle({ checked, onCheckedChange, label }: ToggleProps) {
  return (
    <div className="flex items-center gap-3">
      <Switch.Root
        checked={checked}
        onCheckedChange={onCheckedChange}
        className="w-11 h-6 bg-gray-300 rounded-full relative data-[state=checked]:bg-primary-600 transition-colors cursor-pointer"
      >
        <Switch.Thumb asChild>
          <motion.span
            animate={{ x: checked ? 20 : 2 }}
            transition={{ type: 'spring', stiffness: 500, damping: 30 }}
            className="block w-5 h-5 bg-white rounded-full shadow-sm"
          />
        </Switch.Thumb>
      </Switch.Root>
      {label && <span className="text-sm text-gray-700">{label}</span>}
    </div>
  );
}
