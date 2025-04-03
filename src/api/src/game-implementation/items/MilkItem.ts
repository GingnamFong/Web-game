import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { Examine } from "../../game-base/actions/ExamineAction";
import { Item } from "../../game-base/gameObjects/Item";
import { gameService } from "../../global";
import { Take } from "../actions/TakeAction";

export class MilkItem extends Item implements Examine, Take {
    public static readonly Alias: string = "Milk";

    public constructor() {
        super(MilkItem.Alias);
    }

    public name(): SyncOrAsync<string> {
        return "Milk";
    }

    public examine(): ActionResult | undefined {
        return new TextActionResult([
            "You looked at the bag of milk, there is a picture of someone on the side", "that says is missing and the person in the picture... Kinda looks like YOU!",
        ]);
    }

    public take(): ActionResult | undefined {
        if (gameService.getPlayerSession().ownsFalseIngredient1 || gameService.getPlayerSession().ownsFalseIngredient2 || gameService.getPlayerSession().ownsIngredient2) {
            return new TextActionResult([
                "No, no, no, no, NO! We already took something from the cabinet.", "If we need anything else we can come back later.",
            ]);
        }
        else if (!gameService.getPlayerSession().ownsIngredient2 && !gameService.getPlayerSession().givenIngredient2 && !gameService.getPlayerSession().ownsFalseIngredient1 && !gameService.getPlayerSession().ownsFalseIngredient2) {
            gameService.getPlayerSession().ownsIngredient2 = true;
            return new TextActionResult([
                "You took the bag of milk from the cabinet, maybe we can use this as..", "one the ingredients!",
            ]);
        }
        else {
            return new TextActionResult([
                "There is no use for this anymore.",
            ]);
        }
    }
}
