import React, { useState, useRef } from 'react';
import { useVirtualizer } from '@tanstack/react-virtual';

// 1. Generate 1,000 items with unpredictable content lengths
const MOCK_DATA = Array.from({ length: 1000 }, (_, index) => ({
  id: `item-${index}`,
  title: `Notification #${index + 1}`,
  // Variable length paragraph
  body: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. '.repeat(
    (index % 5) + 1
  ),
  hasImage: index % 7 === 0, // Some items include images
}));

export default function VariableHeightList() {
  const parentRef = useRef(null);
  const [expandedIds, setExpandedIds] = useState(new Set());

  // Toggle expanded state for an individual item
  const toggleExpand = (id) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const virtualizer = useVirtualizer({
    count: MOCK_DATA.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 80, // Approximate starting size
    getItemKey: (index) => MOCK_DATA[index].id,
  });

  return (
    <div
      ref={parentRef}
      style={{
        height: '500px',
        width: '100%',
        maxWith: '600px',
        overflow: 'auto',
        border: '1px solid #ccc',
        borderRadius: '8px',
        fontFamily: 'sans-serif',
      }}
    >
      <div
        style={{
          height: `${virtualizer.getTotalSize()}px`,
          width: '100%',
          position: 'relative',
        }}
      >
        {virtualizer.getVirtualItems().map((virtualRow) => {
          const item = MOCK_DATA[virtualRow.index];
          const isExpanded = expandedIds.has(item.id);

          return (
            <div
              key={virtualRow.key}
              // Register actual DOM height via measureElement
              ref={virtualizer.measureElement}
              data-index={virtualRow.index}
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                transform: `translateY(${virtualRow.start}px)`,
                padding: '16px',
                boxSizing: 'border-box',
                borderBottom: '1px solid #eee',
                backgroundColor: virtualRow.index % 2 === 0 ? '#fafafa' : '#ffffff',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <strong style={{ fontSize: '16px' }}>{item.title}</strong>
                <button
                  onClick={() => toggleExpand(item.id)}
                  style={{
                    padding: '4px 8px',
                    cursor: 'pointer',
                    borderRadius: '4px',
                    border: '1px solid #ccc',
                    background: '#fff',
                  }}
                >
                  {isExpanded ? 'Collapse' : 'Expand'}
                </button>
              </div>

              {/* Variable height text block */}
              <p style={{ margin: '8px 0', color: '#555', lineHeight: '1.4' }}>
                {item.body}
              </p>

              {/* Dynamic UI changes (Expandable section) */}
              {isExpanded && (
                <div
                  style={{
                    marginTop: '12px',
                    padding: '10px',
                    backgroundColor: '#eef6ff',
                    borderRadius: '4px',
                  }}
                >
                  <small>
                    Additional details for item {item.id}. The internal ResizeObserver recalculates the row height automatically when this area mounts.
                  </small>
                </div>
              )}

              {/* Image element with onLoad triggering height recalculation */}
              {item.hasImage && (
                <div style={{ marginTop: '8px' }}>
                  <img
                    src={`https://picsum.photos/seed/${item.id}/400/120`}
                    alt="Sample"
                    style={{ borderRadius: '4px', maxWidth: '100%', display: 'block' }}
                    // Force virtualizer to recalculate after image finishes loading in DOM
                    onLoad={() => queueMicrotask(() => {
      virtualizer.measure();
    })}
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}