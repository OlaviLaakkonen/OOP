import { Shape } from "./shapes.js"
import { ShapeChangeEvent } from "./ShapeChangeEvent.js"

export interface ShapeChangeListener {
  shapeChanged(e: ShapeChangeEvent): void;
}
