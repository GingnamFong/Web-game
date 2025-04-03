import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { Examine } from "../../game-base/actions/ExamineAction";
import { Item } from "../../game-base/gameObjects/Item";
import { gameService } from "../../global";
import { UseSwitch } from "../actions/UseSwitchAction";

export class SwitchItem extends Item implements Examine, UseSwitch {
    public static readonly Alias: string = "Switch";

    public constructor() {
        super(SwitchItem.Alias);
    }

    public name(): SyncOrAsync<string> {
        return "Switch";
    }

    public examine(): ActionResult | undefined {
        return new TextActionResult([
            "You looked at the big red switch. There is some text next to it saying:",
            "<span class='talk'>'Don't turn on the switch. Please ignore.'</span>",
            "<span class='talk'><span class='player'>You:</span> Well, it doesn't say whether I have to ignore the switch or the text.</span>",
        ]);
    }

    public useswitch(): ActionResult | undefined {
        if (!gameService.getPlayerSession().openedSecretDoor) {
            gameService.getPlayerSession().openedSecretDoor = true;
            return new TextActionResult([
                "You activated the switch and a wall suddenly moved!",
            ]);
        }
        else {
            return new TextActionResult([
                "There is no use for this anymore.",
            ]);
        }
    }
}
