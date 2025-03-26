import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { Examine } from "../../game-base/actions/ExamineAction";
import { Item } from "../../game-base/gameObjects/Item";
import { gameService } from "../../global";

export class ResearchRoomItem extends Item implements Examine {
    public static readonly Alias: string = "researchRoomItem";

    public constructor() {
        super(ResearchRoomItem.Alias);
    }

    public name(): string {
        return "Room";
    }

    public examine(): ActionResult | undefined {
        if (gameService.getPlayerSession().currentRoom === "researchRoom")
            return new TextActionResult([
                "You look around the room",
                "There seems to be a lot of science equipment",
                "You see a man in a lab coat",
                "Who is this?",
            ]);
        else {
            return undefined;
        }
    }
}
