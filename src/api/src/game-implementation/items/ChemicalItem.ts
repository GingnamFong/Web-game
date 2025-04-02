import { gameService } from "../../global";
import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { Examine } from "../../game-base/actions/ExamineAction";
import { Item } from "../../game-base/gameObjects/Item";
import { Take } from "../actions/TakeAction";

export class ChemicalItem extends Item implements Examine, Take {
    public static readonly Alias: string = "Chemical";

    public constructor() {
        super(ChemicalItem.Alias);
    }

    public name(): string {
        return "Chemical";
    }

    public examine(): ActionResult | undefined {
        return new TextActionResult([
            "You look at the name of the chemical.", "It says 'Doxylamine hydrogen succinate'", " and because you find the name very confusing and complex that it must be the correct ingredient.",
        ]);
    }

    public take(): ActionResult | undefined {
        if (!gameService.getPlayerSession().ownsIngredient3 && !gameService.getPlayerSession().givenIngredient3) {
            gameService.getPlayerSession().ownsIngredient3 = true;
            return new TextActionResult([
                "You took Doxylamine hydrogen succinate",
            ]);
        }
        else {
            return new TextActionResult([
                "You already took Doxylamine hydrogen succinate.",
            ]);
        }
    }
}
