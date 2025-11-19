import { useState, useRef, useEffect } from "react";
import { GridItemState } from "@/types/grid";
import { pixelsToGrid, gridToPixels } from "@/util/grid";

interface UseGridItemProps {
  initialItem: GridItemState;
  onUpdate: (updates: Partial<GridItemState>) => void;
  onSelect: () => void;
  onDeselect: () => void;
}

export function useGridItem({
  initialItem,
  onUpdate,
  onSelect,
  onDeselect,
}: UseGridItemProps) {
  const [item, setItem] = useState<GridItemState>(initialItem);
  const [isDragging, setIsDragging] = useState(false);

  // before drag poistions
  const dragStartRef = useRef({ mouseX: 0, mouseY: 0, x: 0, y: 0 });

  const startDrag = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).classList.contains("resize-handle")) return;

    // Select the item
    if (!item.isSelected) {
      onSelect();
      setItem((prev) => ({ ...prev, isSelected: true }));
    }

    const abs = gridToPixels(item.x, item.y, item.width, item.height);

    dragStartRef.current = {
      mouseX: e.clientX,
      mouseY: e.clientY,
      x: abs.x,
      y: abs.y,
    };

    setIsDragging(true);
  };

  const onMouseMove = (e: MouseEvent) => {
    if (!isDragging) return;

    const { mouseX, mouseY, x, y } = dragStartRef.current;

    //diff = current mouse position - at start valye
    const dx = e.clientX - mouseX;
    const dy = e.clientY - mouseY;

    setItem((prev) => ({
      ...prev,
      absoluteX: x + dx,
      absoluteY: y + dy,
    }));
  };

  // Drag end handler
  const onMouseUp = () => {
    if (!isDragging) return;

    setIsDragging(false);

    const { absoluteX = 0, absoluteY = 0, width, height } = item;

    const snapped = pixelsToGrid(
      absoluteX,
      absoluteY,
      width,
      height
    );

    setItem((prev) => ({
      ...prev,
      ...snapped,
      absoluteX: undefined,
      absoluteY: undefined,
      isSelected: false,
    }));

    onDeselect();
    onUpdate(snapped);
  };

  useEffect(() => {
    if (isDragging) {
      window.addEventListener("mousemove", onMouseMove);
      window.addEventListener("mouseup", onMouseUp);
    }

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
    };
  }, [isDragging]);

  //TODO - Bound the values at the calling 
  return {
    item,
    isDragging,
    startDrag,
  };
}
