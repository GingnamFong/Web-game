import { gameService } from "../../global";
import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { Examine } from "../../game-base/actions/ExamineAction";
import { Item } from "../../game-base/gameObjects/Item";

export class StorageRoomItem extends Item implements Examine {
    public static readonly Alias: string = "StorageRoomItem";

    public constructor() {
        super(StorageRoomItem.Alias);
    }

    public name(): string {
        return "Room";
    }

    public examine(): ActionResult | undefined {
        if (gameService.getPlayerSession().knowsAboutIngredients && gameService.getPlayerSession().currentRoom === "StorageRoom" && !gameService.getPlayerSession().ownsIngredient3 && !gameService.getPlayerSession().givenIngredient3 && gameService.getPlayerSession().knowsAboutCoffee) {
            gameService.getPlayerSession().foundChemical = true;
            gameService.getPlayerSession().foundMugs = true;
            return new TextActionResult([
                "You look around the room and you find a Chemcial on the shelfs",
                "This should be one of the ingredients for the potion.",
                "You also spot a box of coffee mugs.",
            ]);
        }
        else if (gameService.getPlayerSession().knowsAboutIngredients && gameService.getPlayerSession().currentRoom === "StorageRoom" && !gameService.getPlayerSession().ownsIngredient3 && !gameService.getPlayerSession().givenIngredient3) {
            gameService.getPlayerSession().foundChemical = true;
            return new TextActionResult([
                "You look around the room and you find a Chemcial on the shelfs",
                "This should be one of the ingredients for the potion.",
            ]);
        }
        else if (gameService.getPlayerSession().knowsAboutCoffee && gameService.getPlayerSession().currentRoom === "StorageRoom") {
            gameService.getPlayerSession().foundMugs = true;
            return new TextActionResult([
                "You look around the room and see some shelves with different chemicals on them",
                "You also spot a box of coffee mugs.",
            ]);
        }
        else {
            return new TextActionResult([
                "You look around the storage room. It's packed, but all the shelves are well arranged.",
            ]);
        }
    }
}
