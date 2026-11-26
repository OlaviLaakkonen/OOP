import { Shape } from "./shapes.js";
import { ShapeSelectionEvent } from "./ShapeSelectionEvent.js";
import { ShapeSelectionListener } from "./ShapeSelectionListener.js";
import { ShapeChangeListener } from "./ShapeChangeListener.js"
import { ShapeChangeEvent } from "./ShapeChangeEvent.js"

/**
 * Represents a viewer that displays shapes on a canvas.
 */
export class ShapeViewer implements ShapeChangeListener {

    private _ctx: CanvasRenderingContext2D
    private _canvas: HTMLCanvasElement
    private _shapes: Shape[]
    private _selectedShape: Shape
    private _selectionListeners: ShapeSelectionListener[] = [];

    public constructor(canvasElement: HTMLCanvasElement) {
        this._canvas = canvasElement
        this._ctx = canvasElement.getContext("2d")
        this._shapes = []
    }

    public addSelectionListener(listener: ShapeSelectionListener): void {
        this._selectionListeners.push(listener);
    }

    public getSelectedShapes(): Shape[] {
        return this._selectedShape ? [this._selectedShape] : []
    }

    private fireSelectionEvent(event: ShapeSelectionEvent): void {
        this._selectionListeners.forEach(listener => listener.shapeSelected(event));
    }

    /**
     * Called by a shape when it changes. Redraws the canvas.
     */
    public shapeChanged(e: ShapeChangeEvent): void {
        this.draw()
    }

    public addShapes(shapes: Shape[]): void {
        shapes.forEach(shape => {
            this._shapes.push(shape)
            shape.addListener(this)
        })
        this.draw()
        shapes.forEach(shape => console.log(`Added shape ${shape}`))
    }

    public addShape(shape: Shape): void {
        this._shapes.push(shape)
        shape.addListener(this)
        this.draw()
        console.log(`Added shape ${shape}`)
    }

    public getShapeAt(x: number, y: number): Shape {
        let shape: Shape = null

        this._shapes.forEach(s => {
            if (this._ctx.isPointInPath(s.path, x, y)) {
                shape = s
            }
        })

        return shape
    }

    public selectShape(shape: Shape): void {
        this._selectedShape = shape
        this.draw()
        this.fireSelectionEvent(new ShapeSelectionEvent(shape));
    }

    public clearSelection(): void {
        this.selectShape(null)
    }

    private draw(): void {
        this._ctx.clearRect(0, 0, this._canvas.width, this._canvas.height)

        this._shapes.forEach(shape => {
            this._ctx.save()
            shape.draw(this._ctx)
            if (shape == this._selectedShape) {
                shape.drawSelectionBorder(this._ctx)
            }
            this._ctx.restore()
        })
    }
}