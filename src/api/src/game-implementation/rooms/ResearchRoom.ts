import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { Action } from "../../game-base/actions/Action";
import { ExamineAction } from "../../game-base/actions/ExamineAction";
import { Simple, SimpleAction } from "../../game-base/actions/SimpleAction";
import { GameObject } from "../../game-base/gameObjects/GameObject";
import { Room } from "../../game-base/gameObjects/Room";
import { gameService } from "../../global";
import { ResearchRoomItem } from "../items/ResearchRoomItem";
import { BeginRoom } from "./BeginRoom";

export class ResearchRoom extends Room implements Simple {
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

    public actions(): SyncOrAsync<Action[]> {
        return [
            new ExamineAction(),
            new SimpleAction("south", "Go South"),
        ];
    }

    public objects(): GameObject[] {
        return [
            new ResearchRoomItem(),
        ];
    }

    public examine(): ActionResult | undefined {
        gameService.getPlayerSession().BeginKamerClear = true;
        return new TextActionResult([
            "You have now entered the research room.",
        ]);
    }

    public simple(alias: string): ActionResult | undefined {
        if (alias === "south") {
            const room: Room = new BeginRoom();

            gameService.getPlayerSession().currentRoom = room.alias;

            return room.examine();
        }
        else {
            return undefined;
        }
    }
}
