import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { Examine } from "../../game-base/actions/ExamineAction";
import { Item } from "../../game-base/gameObjects/Item";
import { gameService } from "../../global";
import { Take } from "../actions/TakeAction";

export class PlantItem extends Item implements Examine, Take {
    public static readonly Alias: string = "plant";

    public constructor() {
        super(PlantItem.Alias);
    }

    public name(): SyncOrAsync<string> {
        return "Plant";
    }

    public examine(): ActionResult | undefined {
        return new TextActionResult([
            "You looked at the plant, it is a lavender plant",
        ]);
    }

    public take(): ActionResult | undefined {
        if (!gameService.getPlayerSession().ownsIngredient1 && !gameService.getPlayerSession().givenIngredient1) {
            gameService.getPlayerSession().ownsIngredient1 = true;
            return new TextActionResult([
                "You took a lavender from the plant, maybe we can use this as..", "one the ingredients!",
            ]);
        }
        else {
            return new TextActionResult([
                "You already took a lavender. Why would you take another one? It's bad", "enough that you're taking something from someone else's plant. They", "probably really love that plant, and you're destroying it for your own", "personal gain. I bet you didn't even take the time to fully process that", "what you were doing is bad. I hope you will think twice next time before", "taking something that isn't yours.",
            ]);
        }
    }
}
