import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { Examine } from "../../game-base/actions/ExamineAction";
import { Item } from "../../game-base/gameObjects/Item";
import { gameService } from "../../global";
import { Take } from "../actions/TakeAction";

export class HoneyItem extends Item implements Examine, Take {
    public static readonly Alias: string = "honey";

    public constructor() {
        super(HoneyItem.Alias);
    }

    public name(): SyncOrAsync<string> {
        return "Honey";
    }

    public examine(): ActionResult | undefined {
        return new TextActionResult([
            "You looked at the jar of honey and read that it contains 500 grams.", "Did you know that a single bee produces only 1/12th of a teaspoon of honey", "in its lifetime? This means that approximately 1,200 bees dedicated their", "entire lives to create this one jar of honey.",
        ]);
    }

    public take(): ActionResult | undefined {
        if (gameService.getPlayerSession().talkedWithPrisoner && !gameService.getPlayerSession().ownsFalseIngredient1 && !gameService.getPlayerSession().ownsIngredient3 && !gameService.getPlayerSession().givenIngredient3) {
            gameService.getPlayerSession().ownsFalseIngredient1 = true;
            return new TextActionResult([
                "You took the jar of honey for the prisoner with you.",
            ]);
        }
        else if (gameService.getPlayerSession().ownsFalseIngredient1 || gameService.getPlayerSession().ownsFalseIngredient2 || gameService.getPlayerSession().ownsIngredient2) {
            return new TextActionResult([
                "No, no, no, no, NO! We already took something from the cabinet.", "If we need anything else we can come back later.",
            ]);
        }
        else if (!gameService.getPlayerSession().ownsIngredient2 && !gameService.getPlayerSession().givenIngredient2 && !gameService.getPlayerSession().ownsFalseIngredient1 && !gameService.getPlayerSession().ownsFalseIngredient2) {
            gameService.getPlayerSession().ownsFalseIngredient1 = true;
            return new TextActionResult([
                "You took the jar of honey from the cabinet, maybe we can use this as..", "one the ingredients!",
            ]);
        }
        else {
            return new TextActionResult([
                "There is no use for this anymore.",
            ]);
        }
    }
}
