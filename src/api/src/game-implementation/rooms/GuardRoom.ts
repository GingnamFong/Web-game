import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { Action } from "../../game-base/actions/Action";
import { ExamineAction } from "../../game-base/actions/ExamineAction";
import { Simple, SimpleAction } from "../../game-base/actions/SimpleAction";
import { TalkAction } from "../../game-base/actions/TalkAction";
import { GameObject } from "../../game-base/gameObjects/GameObject";
import { Room } from "../../game-base/gameObjects/Room";
import { gameService } from "../../global";
import { GuardRoomItem } from "../items/GuardRoomItem";
import { ResearchRoom } from "./ResearchRoom";

export class GuardRoom extends Room implements Simple {
    public static readonly Alias: string = "guard room";

    public constructor() {
        super(GuardRoom.Alias);
    }

    public name(): SyncOrAsync<string> {
        return "Guard Room";
    }

    public images(): SyncOrAsync<string[]> {
        return ["GuardRoom"];
    }

    public objects(): GameObject[] {
        return [
            new GuardRoomItem(),
        ];
    }

    public actions(): SyncOrAsync<Action[]> {
        return [
            new ExamineAction(),
            new SimpleAction("south", "Go South"),
            new TalkAction(),
        ];
    }

    public examine(): ActionResult | undefined {
        return new TextActionResult(["You have now entered the Guard Room."]);
    }

    public simple(alias: string): ActionResult | undefined {
        if (alias === "south") {
            const room: Room = new ResearchRoom();

            gameService.getPlayerSession().currentRoom = room.alias;

            return room.examine();
        }
        else {
            return undefined;
        }
    }
}
