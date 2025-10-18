# Remix Stack

A clean, modern Remix.js setup with Redux Toolkit, Tailwind CSS, dnd-kit, Radix UI, and Framer Motion.

## Stack

- **Remix** - Full-stack React framework
- **Redux Toolkit** - State management
- **Tailwind CSS** - Utility-first styling
- **dnd-kit** - Drag and drop functionality
- **Radix UI** - Unstyled, accessible components
- **Framer Motion** - Animation library

## Setup

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

## Component Usage

### Redux Store

```tsx
import { useAppDispatch, useAppSelector } from '~/store/hooks';
import { addItem, removeItem } from '~/store/slices/itemsSlice';

function Component() {
  const dispatch = useAppDispatch();
  const items = useAppSelector((state) => state.items.items);
  
  const handleAdd = () => {
    dispatch(addItem({ id: '1', title: 'New', description: 'Item' }));
  };
  
  return <button onClick={handleAdd}>Add</button>;
}
```

### Modal (Radix UI + Framer Motion)

```tsx
import Modal from '~/components/ui/Modal';

function Component() {
  const [open, setOpen] = useState(false);
  
  return (
    <Modal open={open} onOpenChange={setOpen} title="Title">
      <p>Content here</p>
    </Modal>
  );
}
```

### Dropdown Menu

```tsx
import Dropdown from '~/components/ui/Dropdown';

<Dropdown
  trigger={<button>Actions</button>}
  items={[
    { label: 'Edit', onClick: () => {} },
    { label: 'Delete', onClick: () => {}, variant: 'danger' },
  ]}
/>
```

### Tabs

```tsx
import TabsComponent from '~/components/ui/Tabs';

<TabsComponent
  tabs={[
    { value: 'tab1', label: 'Tab 1', content: <div>Content 1</div> },
    { value: 'tab2', label: 'Tab 2', content: <div>Content 2</div> },
  ]}
/>
```

### Toggle Switch

```tsx
import Toggle from '~/components/ui/Toggle';

const [checked, setChecked] = useState(false);

<Toggle checked={checked} onCheckedChange={setChecked} label="Enable" />
```

### Sortable List (dnd-kit)

```tsx
import SortableList from '~/components/dnd/SortableList';

const [items, setItems] = useState([
  { id: '1', content: <div>Item 1</div> },
  { id: '2', content: <div>Item 2</div> },
]);

<SortableList items={items} onReorder={setItems} />
```

### Drag & Drop Board

```tsx
import DragDropBoard, { DraggableItem } from '~/components/dnd/DragDropBoard';

const [zones, setZones] = useState([
  {
    id: 'zone1',
    label: 'Zone 1',
    items: [
      { id: 'item1', content: <DraggableItem id="item1">Task</DraggableItem> },
    ],
  },
]);

const handleMove = (itemId, fromZone, toZone) => {
  // Handle item movement between zones
};

<DragDropBoard zones={zones} onItemMove={handleMove} />
```

### Framer Motion Animations

```tsx
import { motion } from 'framer-motion';

<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  whileHover={{ scale: 1.05 }}
  className="card"
>
  Content
</motion.div>
```

## Structure

```
app/
├── components/
│   ├── ui/              # Radix UI components
│   │   ├── Modal.tsx
│   │   ├── Dropdown.tsx
│   │   ├── Tabs.tsx
│   │   └── Toggle.tsx
│   └── dnd/             # Drag and drop components
│       ├── SortableList.tsx
│       └── DragDropBoard.tsx
├── store/               # Redux store
│   ├── store.ts
│   ├── hooks.ts
│   └── slices/
│       └── itemsSlice.ts
├── routes/              # Remix routes
│   ├── _index.tsx
│   ├── examples.dnd.tsx
│   ├── examples.ui.tsx
│   └── examples.redux.tsx
└── styles/
    └── tailwind.css
```

## Tailwind Utilities

Custom utility classes available:

- `.btn` - Base button styles
- `.btn-primary` - Primary button
- `.btn-secondary` - Secondary button
- `.card` - Card container

## Examples

Visit `/examples/dnd` for drag and drop examples  
Visit `/examples/ui` for UI component examples  
Visit `/examples/redux` for Redux state management examples

## Build

```bash
npm run build
npm start
```
