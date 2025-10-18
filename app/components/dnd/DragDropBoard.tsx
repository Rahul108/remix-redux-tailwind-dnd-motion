import { DndContext, DragEndEvent, DragOverlay, DragStartEvent, useDraggable, useDroppable } from '@dnd-kit/core';
import { motion } from 'framer-motion';
import { useState } from 'react';

interface DragDropItem {
  id: string;
  content: React.ReactNode;
}

interface DraggableItemProps {
  id: string;
  children: React.ReactNode;
}

function DraggableItem({ id, children }: DraggableItemProps) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({ id });

  const style = transform
    ? {
        transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
      }
    : undefined;

  return (
    <motion.div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      whileHover={{ scale: 1.05 }}
      className={`card cursor-grab active:cursor-grabbing ${
        isDragging ? 'opacity-50' : ''
      }`}
    >
      {children}
    </motion.div>
  );
}

interface DroppableZoneProps {
  id: string;
  children: React.ReactNode;
  items: DragDropItem[];
}

function DroppableZone({ id, children, items }: DroppableZoneProps) {
  const { setNodeRef, isOver } = useDroppable({ id });

  return (
    <div
      ref={setNodeRef}
      className={`min-h-[200px] p-4 rounded-lg border-2 border-dashed transition-colors ${
        isOver ? 'border-primary-500 bg-primary-50' : 'border-gray-300 bg-gray-50'
      }`}
    >
      <h3 className="font-semibold mb-4">{children}</h3>
      <div className="space-y-2">
        {items.map((item) => (
          <div key={item.id}>{item.content}</div>
        ))}
      </div>
    </div>
  );
}

interface DragDropBoardProps {
  zones: Array<{
    id: string;
    label: string;
    items: DragDropItem[];
  }>;
  onItemMove: (itemId: string, fromZone: string, toZone: string) => void;
}

export default function DragDropBoard({ zones, onItemMove }: DragDropBoardProps) {
  const [activeId, setActiveId] = useState<string | null>(null);

  const handleDragStart = (event: DragStartEvent) => {
    setActiveId(event.active.id as string);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    
    if (over) {
      const fromZone = zones.find(zone => 
        zone.items.some(item => item.id === active.id)
      );
      const toZone = zones.find(zone => zone.id === over.id);
      
      if (fromZone && toZone && fromZone.id !== toZone.id) {
        onItemMove(active.id as string, fromZone.id, toZone.id);
      }
    }
    
    setActiveId(null);
  };

  const activeItem = zones
    .flatMap(zone => zone.items)
    .find(item => item.id === activeId);

  return (
    <DndContext onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {zones.map((zone) => (
          <DroppableZone key={zone.id} id={zone.id} items={zone.items}>
            {zone.label}
          </DroppableZone>
        ))}
      </div>
      <DragOverlay>
        {activeId && activeItem ? (
          <div className="card opacity-90 cursor-grabbing">
            {activeItem.content}
          </div>
        ) : null}
      </DragOverlay>
    </DndContext>
  );
}

export { DraggableItem };
