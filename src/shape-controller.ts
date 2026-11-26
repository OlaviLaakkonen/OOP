import { PaletteListener, SelectedActionChangedEvent } from "./shape-palette.js";
import { CanvasAction } from "./shape-actions.js";

/**
 * Listens to the mouse events of the canvas and delegates them to the current action.
 * The current action is changed when the selected action of the palette changes.
 */
export class CanvasController implements PaletteListener {

    // The action that currently receives the mouse events.
    private _currentAction: CanvasAction

    /**
     * Constructs and initializes a CanvasController.
     * 
     * @param initialAction the action that is active at the start.
     * 
     * @param canvas the canvas element whose mouse events are listened to.
     */
    public constructor(initialAction: CanvasAction, canvas: HTMLElement) {
        this._currentAction = initialAction

        canvas.addEventListener("click", (e: MouseEvent) => this._currentAction.onClick(e))
        canvas.addEventListener("mousedown", (e: MouseEvent) => this._currentAction.onMouseDown(e))
        canvas.addEventListener("mousemove", (e: MouseEvent) => this._currentAction.onMouseMove(e))
        canvas.addEventListener("mouseup", (e: MouseEvent) => this._currentAction.onMouseUp(e))
    }

    /**
     * Changes the current action when the selected action of the palette changes.
     * 
     * @param e the event containing the new and previous selected actions.
     */
    public selectedActionChanged(e: SelectedActionChangedEvent): void {
        console.log("CanvasController action changed", e)
        this._currentAction = e.action
    }

}