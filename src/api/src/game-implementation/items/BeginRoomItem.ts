import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { Examine } from "../../game-base/actions/ExamineAction";
import { Item } from "../../game-base/gameObjects/Item";
import { gameService } from "../../global";

export class BeginRoomItem extends Item implements Examine {
    public static readonly Alias: string = "beginRoomItem";

    public constructor() {
        super(BeginRoomItem.Alias);
    }

    public name(): string {
        return "Room";
    }

    public examine(): ActionResult | undefined {
        if (gameService.getPlayerSession().knowsAboutIngredients && gameService.getPlayerSession().currentRoom === "beginRoom") {
            gameService.getPlayerSession().foundPlant = true;
            return new TextActionResult([
                "You look around the room again, but you notice a lavender plant", "on one of the tables",
            ]);
        }
        else if (!gameService.getPlayerSession().foundCode && gameService.getPlayerSession().currentRoom === "beginRoom") {
            gameService.getPlayerSession().foundCode = true;
            return new TextActionResult([
                "You look around the room and you find a table, on the table", "you find a code for something and a map!",
            ]);
        }
        else if (gameService.getPlayerSession().foundCode && gameService.getPlayerSession().currentRoom === "beginRoom") {
            return new TextActionResult([
                "You look around the room again,",
                "but the room seems of no significans...",
                "for now",
            ]);
        }
        else {
            return undefined;
        }
    }
}
