import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { Examine } from "../../game-base/actions/ExamineAction";
import { Item } from "../../game-base/gameObjects/Item";

export class GuardDoorItem extends Item implements Examine {
    public static readonly Alias: string = "guard door";

    public constructor() {
        super(GuardDoorItem.Alias);
    }

    public name(): string {
        return "Door";
    }

    public examine(): ActionResult | undefined {
        return new TextActionResult([
            "You tried to get closer to the door, but someone got in front of you.",
            "Guard: HALT! No one gets pass this door!",
        ]);
    }
}
