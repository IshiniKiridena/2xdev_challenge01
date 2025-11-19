/* eslint-disable react-hooks/preserve-manual-memoization */
'use client';

import { useState, useCallback } from 'react';
import { GridItemState } from '@/types/grid';
import { GridItem } from './GridItem';
import { calculateGridHeight, GRID_CONFIG } from '@/util/grid';
import styles from './Grid.module.css';

//boxes
const INITIAL_ITEMS: GridItemState[] = [
  { id: '1', x: 0, y: 0, width: 2, height: 2, isSelected: false },
  { id: '2', x: 3, y: 0, width: 3, height: 1, isSelected: false },
  { id: '3', x: 6, y: 0, width: 4, height: 3, isSelected: false },
  { id: '4', x: 0, y: 3, width: 2, height: 2, isSelected: false },
  { id: '5', x: 3, y: 2, width: 3, height: 2, isSelected: false },
  // { id: '7', x: 5, y: 5, width: 3, height: 2, isSelected: false },
  // { id: '8', x: 7, y: 8, width: 3, height: 2, isSelected: false },
];

export const Grid: React.FC = () => {
  const [items, setItems] = useState<GridItemState[]>(INITIAL_ITEMS);

  //update box position and size
  const updateItem = useCallback((id: string, updates: Partial<GridItemState>) => {
    console.log(`Updating : ${id}`)
    console.log(`item details : ${JSON.stringify(items.find((item) => item.id === id))}`)
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, ...updates } : item
      )
    );
    console.log(`Updated : ${id}`)
    console.log(`item details : ${JSON.stringify(items.find((item) => item.id === id))}`)
  }, []);

  //call on selection
  const selectItem = useCallback((id: string) => {
    console.log( `Selected : ${id}`)
    setItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              isSelected: true,
              // change these to set vales for resizing
              absoluteX: undefined,
              absoluteY: undefined,
              absoluteWidth: undefined,
              absoluteHeight: undefined,
            }
          : { ...item, isSelected: false }
      )
    );
    console.log(`item details : ${JSON.stringify(items.find((item) => item.id === id))}`)
  }, []);

  const deselectItem = useCallback((id: string) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, isSelected: false } : item
      )
    );
    console.log(`deselected : ${id}`)
    console.log(`item details : ${JSON.stringify(items.find((item) => item.id === id))}`)
  }, []);

  //dynamic grid height
  const gridHeight = calculateGridHeight(items.filter((item) => !item.isSelected));

  return (
    <div className={styles.gridWrapper}>
      <div
        className={styles.grid}
        style={{
          gridTemplateColumns: `repeat(${GRID_CONFIG.COLUMNS}, 1fr)`,
          gap: `${GRID_CONFIG.GAP}px`,
          minHeight: `${gridHeight}px`,
          position: 'relative',
        }}
      >
        {items.map((item) => (
          <GridItem
            key={item.id}
            item={item}
            onUpdate={(updates) => updateItem(item.id, updates)}
            onSelect={() => selectItem(item.id)}
            onDeselect={() => deselectItem(item.id)}
          />
        ))}
      </div>
    </div>
  );
};