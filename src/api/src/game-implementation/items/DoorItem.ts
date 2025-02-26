import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { Examine } from "../../game-base/actions/ExamineAction";
import { Item } from "../../game-base/gameObjects/Item";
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
        return new TextActionResult([
            "You examined the door, but the door seems to be locked by some kind of code",
        ]);
    }

    public usecode(): ActionResult | undefined {
        return new TextActionResult([
            "You went up to the door, but the door is locked by some kind of code",
        ]);
    }
}
