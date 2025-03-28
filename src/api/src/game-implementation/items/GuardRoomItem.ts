import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { Examine } from "../../game-base/actions/ExamineAction";
import { Item } from "../../game-base/gameObjects/Item";

export class GuardRoomItem extends Item implements Examine {
    public static readonly Alias: string = "guardRoomItem";

    public constructor() {
        super(GuardRoomItem.Alias);
    }

    public name(): string {
        return "Room";
    }

    public examine(): ActionResult | undefined {
        return new TextActionResult([
            "You look around the room and you see a door.",
            "There seems to be a guard standing there!",
        ]);
    }
}
