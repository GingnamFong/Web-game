import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { Examine } from "../../game-base/actions/ExamineAction";
import { Item } from "../../game-base/gameObjects/Item";
import { gameService } from "../../global";

export class SecretDungeonRoomItem extends Item implements Examine {
    public static readonly Alias: string = "secretDungeonRoomItem";

    public constructor() {
        super(SecretDungeonRoomItem.Alias);
    }

    public name(): string {
        return "Room";
    }

    public examine(): ActionResult | undefined {
        gameService.getPlayerSession().knowsAboutPrisoner = true;
        return new TextActionResult([
            "You look around the dungeon. There seems to be a lot cells",
            "and one of them actually has someone in it?!",
        ]);
    }
}
