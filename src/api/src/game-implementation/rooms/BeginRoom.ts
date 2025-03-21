import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { Room } from "../../game-base/gameObjects/Room";
import { GameObject } from "../../game-base/gameObjects/GameObject";
import { Action } from "../../game-base/actions/Action";
import { ExamineAction } from "../../game-base/actions/ExamineAction";
import { UseCodeAction } from "../actions/UseCodeAction";
import { DoorItem } from "../items/DoorItem";
import { gameService } from "../../global";
import { ResearchRoom } from "./ResearchRoom";
import { Simple, SimpleAction } from "../../game-base/actions/SimpleAction";
import { BeginRoomItem } from "../items/BeginRoomItem";
import { TakeAction } from "../actions/TakeAction";
import { PlantItem } from "../items/PlantItem";

export class BeginRoom extends Room implements Simple {
    public static readonly Alias: string = "beginRoom";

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
        if (gameService.getPlayerSession().foundPlant) {
            return [
                new PlantItem(),
                new BeginRoomItem(),
                new DoorItem(),
            ];
        }
        else {
            return [
                new BeginRoomItem(),
                new DoorItem(),
            ];
        }
    }

    public actions(): Action[] {
        if (gameService.getPlayerSession().foundPlant) {
            return [
                new ExamineAction(),
                new UseCodeAction(),
                new TakeAction(),
                new SimpleAction("north", "Go North"),
            ];
        }
        else if (gameService.getPlayerSession().openedDoor) {
            return [
                new ExamineAction(),
                new UseCodeAction(),
                new SimpleAction("north", "Go North"),
            ];
        }
        else if (gameService.getPlayerSession().foundCode) {
            return [
                new ExamineAction(),
                new UseCodeAction(),
            ];
        }
        else {
            return [
                new ExamineAction(),
            ];
        }
    }

    public examine(): ActionResult | undefined {
        if (gameService.getPlayerSession().BeginKamerClear) {
            return new TextActionResult([
                "You went back to the room where you began",
            ]);
        }
        return new TextActionResult([
            "You look around..",
            "<span class='talk'><span class='player'>You: </span>Is this a laboratory?!</span>",
            "<span class='talk'><span class='player'>You: </span>Why am I in a laboratory? Who put me here?</span>",
            "<span class='talk'><span class='player'>You: </span>Too many damn questions.</span>",
            "<span class='talk'><span class='player'>You: </span>I need to get out!</span>",
        ]);
    }

    public simple(alias: string): ActionResult | undefined {
        if (alias === "north") {
            const room: Room = new ResearchRoom();

            gameService.getPlayerSession().currentRoom = room.alias;

            return room.examine();
        }
        else {
            return undefined;
        }
    }
}
