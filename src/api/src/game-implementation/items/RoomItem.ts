import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { Examine } from "../../game-base/actions/ExamineAction";
import { Item } from "../../game-base/gameObjects/Item";
import { gameService } from "../../global";

export class DoorCodeItem extends Item implements Examine {
    public static readonly Alias: string = "room";

    public constructor() {
        super(DoorCodeItem.Alias);
    }

    public name(): string {
        return "Room";
    }

    public examine(): ActionResult | undefined {
        if (!gameService.getPlayerSession().foundCode) {
            gameService.getPlayerSession().foundCode = true;
            return new TextActionResult([
                "You look around the room and you find a table, on the table you find a code", "for something.",
            ]);
        }
        else {
            return new TextActionResult([
                "You look around the room again,", "but the room seems of no significans... for now",
            ]);
        }
    }
}
