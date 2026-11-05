import { Shape } from "./shapes.js"

export class ShapeChangeEvent {
  constructor(public readonly shape: Shape) {}
}