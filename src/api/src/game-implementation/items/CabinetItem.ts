import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { Examine } from "../../game-base/actions/ExamineAction";
import { Item } from "../../game-base/gameObjects/Item";
import { gameService } from "../../global";

export class CabinetItem extends Item implements Examine {
    public static readonly Alias: string = "cabinetItem";

    public constructor() {
        super(CabinetItem.Alias);
    }

    public name(): string {
        return "Cabinet";
    }

    public examine(): ActionResult | undefined {
        gameService.getPlayerSession().openedCabinet = true;
        return new TextActionResult([
            "You looked in the cabinet and you see a few items in the cabinet. You see", "sugar, milk and honey. The scientist did ask for something fluid.", "What should we take?",
        ]);
    }
}
