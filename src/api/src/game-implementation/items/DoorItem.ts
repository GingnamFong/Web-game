import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { Examine } from "../../game-base/actions/ExamineAction";
import { Item } from "../../game-base/gameObjects/Item";
import { gameService } from "../../global";
import { UseCode } from "../actions/UseCodeAction";

export class DoorItem extends Item implements Examine, UseCode {
    public static readonly Alias: string = "door";

    public constructor() {
        super(DoorItem.Alias);
    }

    public name(): string {
        return "Door";
    }

    public examine(): ActionResult | undefined {
        if (gameService.getPlayerSession().openedDoor) {
            return new TextActionResult([
                "You examined the open door",
                "I don't know why you try checking an open door, but good for you.",
            ]);
        }
        return new TextActionResult([
            "You examined the door",
            "But the door seems to be locked by some kind of code",
        ]);
    }

    public usecode(): ActionResult | undefined {
        if (gameService.getPlayerSession().openedDoor) {
            return new TextActionResult([
                "The door is already open",
                "Just go trough it already!",
            ]);
        }
        else {
            gameService.getPlayerSession().openedDoor = true;

            return new TextActionResult([
                "You went up to the door and used code that you found.",
                "The door is now open and you can go to the next room.",
            ]);
        }
    }
}
