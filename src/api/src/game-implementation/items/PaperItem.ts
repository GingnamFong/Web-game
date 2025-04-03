import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { Examine } from "../../game-base/actions/ExamineAction";
import { Item } from "../../game-base/gameObjects/Item";
import { gameService } from "../../global";
import { Take } from "../actions/TakeAction";

export class PaperItem extends Item implements Examine, Take {
    public static readonly Alias: string = "Paper";

    public constructor() {
        super(PaperItem.Alias);
    }

    public name(): string {
        return "Paper";
    }

    public examine(): ActionResult | undefined {
        if (gameService.getPlayerSession().foundPaper) {
            gameService.getPlayerSession().knowsAboutSwitch = true;
            return new TextActionResult([
                "You read the piece of paper it says..",
                "<span class='talk'>'We won't be using the dungeon anymore.'</span>",
                "<span class='talk'>'Just cover the switch with some boxes, ok.'</span>",
                "<span class='talk'>'No one will notice it.'</span>",
                ".....",
                "<span class='talk'><span class='player'>You:</span> There's a secret switch?!</span>",
            ]);
        }
        return new TextActionResult([
            "You can't examine a crumbled up piece of paper",
            "When it's still in the garbage can.",
        ]);
    }

    public take(): ActionResult | undefined {
        gameService.getPlayerSession().foundPaper = true;
        return new TextActionResult([
            "You took the piece of paper out the garbage can",
            "and unfold the paper so that it's readable",
        ]);
    }
}
