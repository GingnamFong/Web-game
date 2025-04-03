import { Action } from "../../game-base/actions/Action";
import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { gameService } from "../../global";
import { PlayerSession } from "../types";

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
        const inventory: string[] = [];

        const playerSession: PlayerSession = gameService.getPlayerSession();

        // Controleer of de speler bepaalde objecten heeft gevonden en voeg ze toe aan de inventory
        if (playerSession.foundPlant) {
            inventory.push("Lavender plant");
        }
        if (playerSession.foundMugs) {
            inventory.push("Mug");
        }
        if (playerSession.foundCode) {
            inventory.push("Code");
        }
        if (playerSession.foundChemical) {
            inventory.push("Doxylamine Hydrogen Succinate");
        }
        if (playerSession.foundKey) {
            inventory.push("Key");
        }

        const styledInventory: string[] = inventory.map(item => `<span class="item">${item}</span>`);
        return new TextActionResult([`You have: ${styledInventory.join(", ") || "nothing"}`]);
    }
}
