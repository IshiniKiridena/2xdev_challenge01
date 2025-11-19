"use client";

import { useState, useEffect } from "react";
import { GridItemState } from "@/types/grid";
import { gridToPixels, GRID_CONFIG } from "@/util/grid";
import styles from "./Grid.module.css";
//import { useGridItem } from "@/hooks/useGridItem";

interface GridItemProps {
  item: GridItemState;
  onUpdate: (updates: Partial<GridItemState>) => void;
  onSelect: () => void;
  onDeselect: () => void;
}

//for each box
export const GridItem: React.FC<GridItemProps> = ({
  //item: initialItem,
  item,
  onUpdate,
  onSelect,
  // onDeselect,
}) => {
  // const {
  //   item,
  //   isDragging,
  //   handleMouseDown,
  //   handleMouseMove,
  //   handleMouseUp,
  // } = useGridItem({ initialItem, onUpdate, onSelect, onDeselect });

  
  const [dragging, setDragging] = useState(false);
  const [resizing, setResizing] = useState(false);
  //resize start
  const [resizeStart, setResizeStart] = useState({ x: 0, y: 0, w: 0, h: 0 });
  //drag start
  const [dragStart, setDragStart] = useState({ x: 0, y: 0, px: 0, py: 0 });

  const pixelPos = gridToPixels(item.x, item.y, item.width, item.height);

  const style: React.CSSProperties = item.isSelected
    ? {
        position: "absolute",
        left: `${item.absoluteX ?? pixelPos.x}px`,
        top: `${item.absoluteY ?? pixelPos.y}px`,
        width: `${item.absoluteWidth ?? pixelPos.width}px`,
        height: `${item.absoluteHeight ?? pixelPos.height}px`,
        zIndex: 100,
      }
    : {
        gridColumn: `${item.x + 1} / span ${item.width}`,
        gridRow: `${item.y + 1} / span ${item.height}`,
      };

  //click and drag init
  const handleMouseDown = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).classList.contains("resize-handle")) {
      return;
    }

    if (!item.isSelected) {
      onSelect();
    }

    setDragging(true);
    setDragStart({
      x: e.clientX,
      y: e.clientY,
      px: item.absoluteX ?? pixelPos.x, //new x pos
      py: item.absoluteY ?? pixelPos.y, //new y pos
    });
    console.log("-----", JSON.stringify(item));
  };

  //to resizing arm
  const handleResizeStart = (e: React.MouseEvent) => {
    e.preventDefault();
    if (!item.isSelected) {
      onSelect();
    }

    setResizing(true);
    setResizeStart({
      x: e.clientX,
      y: e.clientY,
      w: item.absoluteWidth ?? pixelPos.width, //new width
      h: item.absoluteHeight ?? pixelPos.height, //new height
    });
  };

  useEffect(() => {
    if (!dragging && !resizing) return;

    const handleMouseMove = (e: MouseEvent) => {
      if (dragging) {
        //diff = current mouse position - position at start
        const deltaX = e.clientX - dragStart.x;
        const deltaY = e.clientY - dragStart.y;

        onUpdate({
          //nex pixel position = position at start + difference
          absoluteX: dragStart.px + deltaX,
          absoluteY: dragStart.py + deltaY,
          absoluteWidth: item.absoluteWidth ?? pixelPos.width, //no changes
          absoluteHeight: item.absoluteHeight ?? pixelPos.height, //no changes
        });
      }

      if (resizing) {
        //diff = current mouse position - size at start
        const deltaX = e.clientX - resizeStart.x;
        const deltaY = e.clientY - resizeStart.y;

        onUpdate({
          //new size = initial size + diff
          absoluteWidth: Math.max(50, resizeStart.w + deltaX),
          absoluteHeight: Math.max(50, resizeStart.h + deltaY),
        });
      }
    };

    const handleMouseUp = () => {
      if (dragging || resizing) {
        setDragging(false);
        setResizing(false);
      }
    };

    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseup", handleMouseUp);

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
    };
  }, [dragging, resizing, dragStart, resizeStart, item, onUpdate, pixelPos]);

  // return (
  //   <div
  //     style={style}
  //     className={`${styles.gridItem} ${
  //       item.isSelected ? styles.selected : styles.unselected
  //     }`}
  //     onMouseDown={handleMouseDown}
  //     onMouseMove={handleMouseMove}
  //     onMouseUp={handleMouseUp}
  //   >
  //     <div className={styles.content}>
  //       <div className={styles.header}>Item {item.id}</div>
  //       <div className={styles.body}>
  //         {item.width}x{item.height}
  //       </div>
  //     </div>

  //     {item.isSelected && (
  //       <div
  //         className={`${styles.resizeHandle} resize-handle`}
  //         onMouseDown={(e) => {
  //           e.stopPropagation(); // prevent drag start
  //           item.isSelected && handleMouseDown(e); // could also create a handleResize hook
  //         }}
  //       />
  //     )}
  //   </div>
  // );

  return (
    <div
      style={style}
      className={`${styles.gridItem} ${
        item.isSelected ? styles.selected : styles.unselected
      }`}
      onMouseDown={handleMouseDown}
      onClick={() => !item.isSelected && onSelect()}
    >
      <div className={styles.content}>
        <div className={styles.header}>Box {item.id}</div>
        {/* <div className={styles.body}>
          {item.width}x{item.height}
        </div> */}
      </div>

      {item.isSelected && (
        <div
          className={`${styles.resizeHandle} resize-handle`}
          onMouseDown={handleResizeStart}
        />
      )}
    </div>
  );

  
};
