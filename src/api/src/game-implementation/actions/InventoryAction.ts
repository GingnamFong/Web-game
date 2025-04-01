import { Action } from "../../game-base/actions/Action";
import { SwitchPageActionResult } from "../actionResults/SwitchPageActionResult";
import { Page } from "../../../src/../../web/src/enums/Page";
import { ActionResult } from "../../game-base/actionResults/ActionResult";

/**
 * Action that opens the inventory page
 */
export class InventoryAction extends Action {
    /** Unique alias for the open inventory action */
    public static readonly Alias: string = "open-inventory";

    /**
     * Constructor for the OpenInventoryAction
     */
    public constructor() {
        // The second parameter (false) indicates this action doesn't require an object
        super(InventoryAction.Alias, false);
    }

    /**
     * Get the display name of the action
     * @returns Action name
     */
    public name(): string {
        return "Inventory";
    }

    /**
     * Execute the action and switch the page to inventory
     * @returns ActionResult to change to Inventory page
     */
    public execute(): ActionResult {
        // Explicitly convert Page enum to string
        return new SwitchPageActionResult(Page.Inventory);
    }
}
