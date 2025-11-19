/* eslint-disable @typescript-eslint/no-explicit-any */
import { GridItemPosition } from '@/types/grid';

const GRID_COLUMNS = 10;
const CELL_WIDTH = 100; // pixels
const CELL_HEIGHT = 100; // pixels
const GAP = 8; // pixels

export const GRID_CONFIG = {
  COLUMNS: GRID_COLUMNS,
  CELL_WIDTH,
  CELL_HEIGHT,
  GAP,
};


//Convert grid coordinates to pixel position
export const gridToPixels = (
  gridX: number,
  gridY: number,
  gridWidth: number,
  gridHeight: number
) => {
  //const gaps[] = 
  const totalGapX = (gridWidth - 1) * GRID_CONFIG.GAP;
  const totalGapY = (gridHeight - 1) * GRID_CONFIG.GAP;

  return {
    x: gridX * (GRID_CONFIG.CELL_WIDTH + GRID_CONFIG.GAP), //accounting space between cells
    y: gridY * (GRID_CONFIG.CELL_HEIGHT + GRID_CONFIG.GAP),
    width: gridWidth * GRID_CONFIG.CELL_WIDTH + totalGapX,
    height: gridHeight * GRID_CONFIG.CELL_HEIGHT + totalGapY,
  };
};

//Convert pixel position back to grid coordinates
export const pixelsToGrid = (
  pixelX: number,
  pixelY: number,
  pixelWidth: number,
  pixelHeight: number
): GridItemPosition => {
  const cellSize = GRID_CONFIG.CELL_WIDTH + GRID_CONFIG.GAP;

  let gridX = Math.round(pixelX / cellSize);
  let gridY = Math.round(pixelY / cellSize);

  let gridWidth = Math.round(pixelWidth / cellSize);
  let gridHeight = Math.round(pixelHeight / cellSize);

  // Ensure minimum size
  gridWidth = Math.max(1, gridWidth);
  gridHeight = Math.max(1, gridHeight);

  // Keep within bounds
  gridX = Math.max(0, Math.min(gridX, GRID_COLUMNS - gridWidth));
  gridY = Math.max(0, gridY);

  return {
    x: gridX,
    y: gridY,
    width: gridWidth,
    height: gridHeight,
  };
};


//Calculate total grid height needed
export const calculateGridHeight = (items: any[]): number => {
  if (items.length === 0) return 0;
  const maxBottom = Math.max(...items.map((item) => item.y + item.height));
  return maxBottom * (GRID_CONFIG.CELL_HEIGHT + GRID_CONFIG.GAP);
};