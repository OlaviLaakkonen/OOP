import { Shape } from "./shapes.js";
import { ShapeSelectionEvent } from "./ShapeSelectionEvent.js";
import { ShapeSelectionListener } from "./ShapeSelectionListener.js";

export class PropertiesComponent implements ShapeSelectionListener {

    private _shape: Shape | null = null;
    private _input: HTMLInputElement;

    constructor(input: HTMLInputElement) {
        this._input = input;
        this._input.disabled = true;

        this._input.addEventListener("change", () => {
            if (this._shape) {
                this._shape.style = this._input.value;
            }
        });
    }

    public shapeSelected(event: ShapeSelectionEvent): void {
        this._shape = event.shape;
        this._input.disabled = !this._shape;
        this._input.value = this._shape ? this._shape.style : "";
    }
}