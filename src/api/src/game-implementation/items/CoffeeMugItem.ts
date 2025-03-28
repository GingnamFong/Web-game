import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { Examine } from "../../game-base/actions/ExamineAction";
import { Item } from "../../game-base/gameObjects/Item";
import { gameService } from "../../global";
import { Take } from "../actions/TakeAction";

export class CoffeeMugItem extends Item implements Examine, Take {
    public static readonly Alias: string = "coffeeMugItem";

    public constructor() {
        super(CoffeeMugItem.Alias);
    }

    public name(): string {
        return "Coffee Mug";
    }

    public examine(): ActionResult | undefined {
        return new TextActionResult([
            "You look in the box of coffee mugs, and the number of coffee mugs is massive.", "You: You know what else's massive?", "...", "...........", "I don't want to hear it.",
        ]);
    }

    public take(): ActionResult | undefined {
        gameService.getPlayerSession().ownsCoffeeMug = true;
        return new TextActionResult([
            "You look in the box of coffee mugs and decide to take on with you.", "Perhaps it can be of some use later.",
        ]);
    }
}
