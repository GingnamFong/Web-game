import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { Examine } from "../../game-base/actions/ExamineAction";
import { Item } from "../../game-base/gameObjects/Item";
import { gameService } from "../../global";

export class LoungeRoomItem extends Item implements Examine {
    public static readonly Alias: string = "loungeRoomItem";

    public constructor() {
        super(LoungeRoomItem.Alias);
    }

    public name(): string {
        return "Room";
    }

    public examine(): ActionResult | undefined {
        if (gameService.getPlayerSession().knowsAboutIngredients) {
            gameService.getPlayerSession().foundCabinet = true;
            return new TextActionResult([
                "You examine the lounge. The room looks pretty clean and there is a coffee", "machine you can use, but you also notice a cabinet.",
            ]);
        }
        return new TextActionResult([
            "You examine the lounge. The room looks pretty clean and there is a coffee", "machine you can use.",
        ]);
    }
}
