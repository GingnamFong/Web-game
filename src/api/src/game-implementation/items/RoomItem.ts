import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { Examine } from "../../game-base/actions/ExamineAction";
import { Item } from "../../game-base/gameObjects/Item";

export class DoorCodeItem extends Item implements Examine {
    public static readonly Alias: string = "room";

    public constructor() {
        super(DoorCodeItem.Alias);
    }

    public name(): string {
        return "Room";
    }

    public examine(): ActionResult | undefined {
        return new TextActionResult([
            "You look around the room and you find a table, on the table you find a code", "for something.",
        ]);
    }
}
