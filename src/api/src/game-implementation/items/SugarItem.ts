import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { Examine } from "../../game-base/actions/ExamineAction";
import { Item } from "../../game-base/gameObjects/Item";
import { gameService } from "../../global";
import { Take } from "../actions/TakeAction";

export class SugarItem extends Item implements Examine, Take {
    public static readonly Alias: string = "Sugar";

    public constructor() {
        super(SugarItem.Alias);
    }

    public name(): SyncOrAsync<string> {
        return "Sugar";
    }

    public examine(): ActionResult | undefined {
        return new TextActionResult([
            "You looked at the jar of sugar.", "Inside, you see only pure white sugar cubes.",
        ]);
    }

    public take(): ActionResult | undefined {
        if (gameService.getPlayerSession().ownsFalseIngredient1 || gameService.getPlayerSession().ownsFalseIngredient2 || gameService.getPlayerSession().ownsIngredient2) {
            return new TextActionResult([
                "No, no, no, no, NO! We already took something from the cabinet.", "If we need anything else we can come back later.",
            ]);
        }
        else if (!gameService.getPlayerSession().ownsIngredient2 && !gameService.getPlayerSession().givenIngredient2 && !gameService.getPlayerSession().ownsFalseIngredient1 && !gameService.getPlayerSession().ownsFalseIngredient2) {
            gameService.getPlayerSession().ownsFalseIngredient2 = true;
            return new TextActionResult([
                "You took the jar of sugar from the cabinet, maybe we can use this as..", "one the ingredients!",
            ]);
        }
        else {
            return new TextActionResult([
                "There is no use for this anymore.",
            ]);
        }
    }
}
