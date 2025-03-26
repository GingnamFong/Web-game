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
        return new TextActionResult([
            "You look around the room and you find Doxylamine hydrogen succinate on the shelfs",
            "This should be one of the ingredients for the potion.",
        ]);
    }
}
