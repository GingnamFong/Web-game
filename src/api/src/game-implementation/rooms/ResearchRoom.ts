import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { Action } from "../../game-base/actions/Action";
import { ExamineAction } from "../../game-base/actions/ExamineAction";
import { Simple, SimpleAction } from "../../game-base/actions/SimpleAction";
import { TalkAction } from "../../game-base/actions/TalkAction";
import { ScientistCharacter } from "../characters/ScientistCharacter";
import { GameObject } from "../../game-base/gameObjects/GameObject";
import { Room } from "../../game-base/gameObjects/Room";
import { gameService } from "../../global";
import { ResearchRoomItem } from "../items/ResearchRoomItem";
import { BeginRoom } from "./BeginRoom";
import { GuardRoom } from "./GuardRoom";
import { LoungeRoom } from "./LoungeRoom";
import { UseMapAction } from "../actions/UseMapAction";
import { MapItem } from "../items/MapItem";
import { StorageRoom } from "./StorageRoom";
import { InventoryAction } from "../actions/InventoryAction";

export class ResearchRoom extends Room implements Simple {
    public static readonly Alias: string = "researchRoom";

    public constructor() {
        super(ResearchRoom.Alias);
    }

    public name(): string {
        return "Research Room";
    }

    public images(): string[] {
        if (gameService.getPlayerSession().talkingToScientist) {
            return ["ResearchRoomTalk"];
        }
        else {
            return ["ResearchRoom"];
        }
    }

    public actions(): SyncOrAsync<Action[]> {
        return [
            new ExamineAction(),
            new SimpleAction("south", "Begin Room"),
            new SimpleAction("west", "Storage Room"),
            new SimpleAction("east", "Lounge"),
            new SimpleAction("north", "Guard Room"),
            new TalkAction(),
            new UseMapAction(),
            new InventoryAction(),
        ];
    }

    public objects(): GameObject[] {
        return [
            new ResearchRoomItem(),
            new ScientistCharacter(),
            new MapItem(),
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
        else if (alias === "west") {
            const room: Room = new StorageRoom();

            gameService.getPlayerSession().currentRoom = room.alias;

            return room.examine();
        }
        else if (alias === "east") {
            const room: Room = new LoungeRoom();

            gameService.getPlayerSession().currentRoom = room.alias;

            return room.examine();
        }
        else if (alias === "north") {
            const room: Room = new GuardRoom();

            gameService.getPlayerSession().currentRoom = room.alias;

            return room.examine();
        }
        else {
            return undefined;
        }
    }
}
