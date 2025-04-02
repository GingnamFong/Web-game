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
        if (gameService.getPlayerSession().knowsAboutSwitch && gameService.getPlayerSession().currentRoom === "StorageRoom" && gameService.getPlayerSession().knowsAboutCoffee) {
            gameService.getPlayerSession().foundSwitch = true;
            gameService.getPlayerSession().foundMugs = true;
            return new TextActionResult([
                "You look around the room and you try to feel the button with your hand.",
                "You feel something and decide to move the box aside and find a hidden switch",
                "You also spot a box of coffee mugs.",
            ]);
        }
        else if (gameService.getPlayerSession().knowsAboutSwitch && gameService.getPlayerSession().currentRoom === "StorageRoom") {
            gameService.getPlayerSession().foundSwitch = true;
            return new TextActionResult([
                "You look around the room and you try to feel the button with your hand.",
                "You feel something and decide to move the box aside and find a hidden switch",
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
