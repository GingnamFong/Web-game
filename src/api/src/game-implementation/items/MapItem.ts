import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { Examine } from "../../game-base/actions/ExamineAction";
import { Item } from "../../game-base/gameObjects/Item";

export class MapItem extends Item implements Examine {
    public static readonly Alias: string = "mapItem";

    public constructor() {
        super(MapItem.Alias);
    }

    public name(): string {
        return "Map";
    }

    public examine(): ActionResult | undefined {
        return new TextActionResult([
            "This is the map of whole laboratory. You can use the map to see layout for yourself!",
        ]);
    }
}
