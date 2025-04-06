import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { Examine } from "../../game-base/actions/ExamineAction";
import { Item } from "../../game-base/gameObjects/Item";
import { gameService } from "../../global";
import { UseKey } from "../actions/UseKeyAction";

export class GuardDoorItem extends Item implements Examine, UseKey {
    public static readonly Alias: string = "guard door";

    public constructor() {
        super(GuardDoorItem.Alias);
    }

    public name(): string {
        return "Door";
    }

    public examine(): ActionResult | undefined {
        if (gameService.getPlayerSession().defeatedGuard) {
            return new TextActionResult([
                "You gott closer to the door, but it seems to be locked and needs a key.",
                "<span class='talk'><span class='player'>You:</span> Where can I possibly find a key?</span>",
            ]);
        }
        return new TextActionResult([
            "You tried to get closer to the door, but someone got in front of you.",
            "<span class='talk'><span class='guard'>Guard:</span> HALT! No one gets pass this door!</span>",
        ]);
    }

    public usekey(): ActionResult | undefined {
        if (gameService.getPlayerSession().openedExitDoor) {
            return new TextActionResult([
                "What are you waiting for!",
                "Just go through the door already!",
            ]);
        }
        else {
            gameService.getPlayerSession().openedExitDoor = true;
            return new TextActionResult([
                "You used the key on the exit door and the door opened.",
                "This is it! You're chance to escape!",
            ]);
        }
    }
}
