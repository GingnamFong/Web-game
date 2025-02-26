import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { Room } from "../../game-base/gameObjects/Room";
import { GameObject } from "../../game-base/gameObjects/GameObject";
import { Action } from "../../game-base/actions/Action";
import { DoorCodeItem } from "../items/RoomItem";
import { ExamineAction } from "../../game-base/actions/ExamineAction";
import { UseCodeAction } from "../actions/UseCodeAction";
import { DoorItem } from "../items/DoorItem";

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

    public objects(): GameObject[] {
        return [
            new DoorCodeItem(),
            new DoorItem(),
        ];
    }

    public actions(): Action[] {
        return [
            new ExamineAction(),
            new UseCodeAction(),
        ];
    }

    public examine(): ActionResult | undefined {
        return new TextActionResult([
            "You wake up on the ground with no memory of what happened the day ",
            "before, but it seems as though you are trapped in some sort of ",
            "laboratory and the only path you can go is north.",
        ]);
    }
}
