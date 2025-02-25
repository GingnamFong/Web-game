import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { Room } from "../../game-base/gameObjects/Room";

export class BeginRoom extends Room {
    public static readonly Alias: string = "beginroom";

    public constructor() {
        super(BeginRoom.Alias);
    }

    public name(): string {
        return "Begin Room";
    }

    public images(): string[] {
        return ["BeginRoom"];
    }

    public examine(): ActionResult | undefined {
        return new TextActionResult(["You wake up on the ground with no memory of what happened the day ", "before, but it seems as though you are trapped in some sort of ", "laboratory and the only path you can go is north."]);
    }
}
