import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { Examine } from "../../game-base/actions/ExamineAction";
import { Item } from "../../game-base/gameObjects/Item";
import { gameService } from "../../global";

export class GarbageCanItem extends Item implements Examine {
    public static readonly Alias: string = "Garbage can";

    public constructor() {
        super(GarbageCanItem.Alias);
    }

    public name(): string {
        return "Garbage Can";
    }

    public examine(): ActionResult | undefined {
        gameService.getPlayerSession().examinedGarbageCan = true;
        return new TextActionResult([
            "You look inside the garbage can",
            "There seems to be nothing in it other than a crumbled up piece of paper.",
        ]);
    }
}
