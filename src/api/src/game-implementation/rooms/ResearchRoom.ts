import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { Room } from "../../game-base/gameObjects/Room";

export class ResearchRoom extends Room {
    public static readonly Alias: string = "researchRoom";

    public constructor() {
        super(ResearchRoom.Alias);
    }

    public name(): string {
        return "Research Room";
    }

    public images(): string[] {
        return ["ResearchRoom"];
    }

    public examine(): ActionResult | undefined {
        return new TextActionResult([
            "You have now entered the research room.",
        ]);
    }
}
