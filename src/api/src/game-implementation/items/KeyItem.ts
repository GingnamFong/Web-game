import { gameService } from "../../global";
import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { Examine } from "../../game-base/actions/ExamineAction";
import { Item } from "../../game-base/gameObjects/Item";
import { Take } from "../actions/TakeAction";

export class KeyItem extends Item implements Examine, Take {
    public static readonly Alias: string = "key";

    public constructor() {
        super(KeyItem.Alias);
    }

    public name(): string {
        return "Key";
    }

    public examine(): ActionResult | undefined {
        return new TextActionResult([
            "You look at the key, there seems to be a label on it.", "It says 'Master Key'",
        ]);
    }

    public take(): ActionResult | undefined {
        if (gameService.getPlayerSession().defeatedGuard && !gameService.getPlayerSession().ownsKey) {
            gameService.getPlayerSession().ownsKey = true;
            return new TextActionResult([
                "You took the key from the guard with you.",
            ]);
        }
        else {
            return new TextActionResult([
                "Just use the key on the door already!",
            ]);
        }
    }
}
