import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { Room } from "../../game-base/gameObjects/Room";
import { GameObject } from "../../game-base/gameObjects/GameObject";
import { Action } from "../../game-base/actions/Action";
import { ExamineAction } from "../../game-base/actions/ExamineAction";
import { UseCodeAction } from "../actions/UseCodeAction";
import { BeginDoorItem } from "../items/BeginDoorItem";
import { gameService } from "../../global";
import { ResearchRoom } from "./ResearchRoom";
import { Simple, SimpleAction } from "../../game-base/actions/SimpleAction";
import { BeginRoomItem } from "../items/BeginRoomItem";
import { TakeAction } from "../actions/TakeAction";
import { PlantItem } from "../items/PlantItem";
import { MapItem } from "../items/MapItem";
import { UseMapAction } from "../actions/UseMapAction";
import { InventoryAction } from "../actions/InventoryAction";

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
                new BeginDoorItem(),
                new MapItem(),
            ];
        }
        else if (gameService.getPlayerSession().foundCode) {
            return [
                new BeginRoomItem(),
                new BeginDoorItem(),
                new MapItem(),
            ];
        }
        else {
            return [
                new BeginRoomItem(),
                new BeginDoorItem(),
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
                new UseMapAction(),
                new InventoryAction(),
            ];
        }
        else if (gameService.getPlayerSession().openedDoor) {
            return [
                new ExamineAction(),
                new UseCodeAction(),
                new SimpleAction("north", "Go North"),
                new UseMapAction(),
                new InventoryAction(),
            ];
        }
        else if (gameService.getPlayerSession().foundCode) {
            return [
                new ExamineAction(),
                new UseCodeAction(),
                new UseMapAction(),
                new InventoryAction(),
            ];
        }
        else {
            return [
                new ExamineAction(),
                new InventoryAction(),
            ];
        }
    }

    public examine(): ActionResult | undefined {
        if (gameService.getPlayerSession().BeginKamerClear) {
            return new TextActionResult([
                "You went back to the room where you began",
            ]);
        }
        else if (gameService.getPlayerSession().introClear) {
            return new TextActionResult([
                "<span class='talk'><span class='player'>You: </span>Okay, let's see..</span>",
            ]);
        }
        else {
            return new TextActionResult([
                "<span class='talk'><span class='player'>You: </span>Okay, let's see..</span>",
            ]);
        }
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
