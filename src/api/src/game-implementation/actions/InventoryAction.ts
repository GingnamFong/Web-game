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
        if (playerSession.ownsIngredient1) {
            inventory.push("Lavender plant");
        }
        if (playerSession.ownsCoffeeMug) {
            inventory.push("Mug");
        }
        if (playerSession.ownsCoffee) {
            inventory.push("Coffee");
        }
        if (playerSession.ownsCoffeeWithMilk) {
            inventory.push("Coffee with milk");
        }
        if (playerSession.ownsCoffeeWithSugar) {
            inventory.push("Coffee with sugar");
        }
        if (playerSession.ownsPotion) {
            inventory.push("Potion of Sleeping");
        }
        if (playerSession.ownsMixedCoffee) {
            inventory.push("Coffee mixed with potion");
        }
        if (playerSession.foundCode) {
            inventory.push("Code");
        }
        if (playerSession.foundCode) {
            inventory.push("Map");
        }
        if (playerSession.foundPaper) {
            inventory.push("Paper");
        }
        if (playerSession.ownsIngredient3) {
            inventory.push("Doxylamine Hydrogen Succinate");
        }
        if (playerSession.ownsIngredient2) {
            inventory.push("Milk");
        }
        if (playerSession.ownsFalseIngredient1) {
            inventory.push("Honey");
        }
        if (playerSession.ownsFalseIngredient2) {
            inventory.push("Sugar");
        }
        if (playerSession.ownsKey) {
            inventory.push("Key");
        }

        const styledInventory: string[] = inventory.map(item => `<span class="item">${item}</span>`);
        return new TextActionResult([`You have: ${styledInventory.join(", ") || "nothing"}`]);
    }
}
