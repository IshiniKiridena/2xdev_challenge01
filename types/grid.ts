// export interface BoxItem {
//   xInit: number; 
//   yInit: number; 
//   widthInit: number; 
//   heightInit: number; 
// }

export interface GridItemPosition {
  x: number; // col indexs
  y: number; // row indexs
  width: number; // col - grid unit
  height: number; // row - grid unit
}

export interface GridItemState extends GridItemPosition {
  id: string;
  isSelected: boolean;
  absoluteX?: number; // initial location when seelcted initially
  absoluteY?: number; //  ""
  absoluteWidth?: number; // initial pixel width when selected
  absoluteHeight?: number; // initial pixel height when selected
}

export interface GridContextType {
  items: GridItemState[];
  updateItem: (id: string, updates: Partial<GridItemState>) => void;
  selectItem: (id: string) => void;
  deselectItem: (id: string) => void;
}