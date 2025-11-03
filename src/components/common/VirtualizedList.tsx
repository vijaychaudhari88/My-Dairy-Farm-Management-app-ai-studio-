import React, { useState, useRef, useEffect, UIEvent } from 'react';

// Require items to have a unique 'id' for keying
interface ItemWithId {
  id: string | number;
}

interface VirtualizedListProps<T extends ItemWithId> {
  items: T[];
  itemHeight: number;
  renderItem: (item: T) => React.ReactNode;
}

const VirtualizedList = <T extends ItemWithId>({ items, itemHeight, renderItem }: VirtualizedListProps<T>) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollTop, setScrollTop] = useState(0);
  const [containerHeight, setContainerHeight] = useState(0);

  useEffect(() => {
    const element = containerRef.current;
    if (!element) return;

    setContainerHeight(element.clientHeight);
    const resizeObserver = new ResizeObserver(() => {
      if (element) setContainerHeight(element.clientHeight);
    });
    resizeObserver.observe(element);
    return () => resizeObserver.disconnect();
  }, []);

  const handleScroll = (e: UIEvent<HTMLDivElement>) => {
    setScrollTop(e.currentTarget.scrollTop);
  };

  const startIndex = Math.max(0, Math.floor(scrollTop / itemHeight) - 1); // Render one item before
  const visibleItemsCount = containerHeight > 0 ? Math.ceil(containerHeight / itemHeight) : 0;
  const endIndex = Math.min(items.length, startIndex + visibleItemsCount + 2); // Render two items after

  const visibleItems = items.slice(startIndex, endIndex);

  return (
    <div ref={containerRef} className="h-full w-full overflow-y-auto" onScroll={handleScroll}>
      <div style={{ height: `${items.length * itemHeight}px`, position: 'relative' }}>
        {visibleItems.map((item) => {
          const itemIndex = items.indexOf(item);
          return (
            <div
              key={item.id}
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: `${itemHeight}px`,
                transform: `translateY(${itemIndex * itemHeight}px)`,
              }}
            >
              {renderItem(item)}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default VirtualizedList;