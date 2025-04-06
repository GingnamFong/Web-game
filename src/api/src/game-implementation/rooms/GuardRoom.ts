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
import { GuardCharacter } from "../characters/GuardCharacter";
import { GuardDoorItem } from "../items/GuardDoorItem";
import { UseMapAction } from "../actions/UseMapAction";
import { MapItem } from "../items/MapItem";
import { KeyItem } from "../items/KeyItem";
import { UseKeyAction } from "../actions/UseKeyAction";
import { TakeAction } from "../actions/TakeAction";
import { InventoryAction } from "../actions/InventoryAction";
import { OutroRoom } from "./OutroRoom";
import { SecretOutroRoom } from "./SecretOutroRoom";

export class GuardRoom extends Room implements Simple {
    public static readonly Alias: string = "guard room";

    public constructor() {
        super(GuardRoom.Alias);
    }

    public name(): SyncOrAsync<string> {
        return "Guard Room";
    }

    public images(): SyncOrAsync<string[]> {
        if (gameService.getPlayerSession().openedExitDoor) {
            return ["OpenDoor"];
        }
        else if (gameService.getPlayerSession().defeatedGuard) {
            return ["GuardDefeated"];
        }
        else if (gameService.getPlayerSession().talkingToGuard) {
            return ["GuardRoomTalk"];
        }
        return ["GuardRoom"];
    }

    public objects(): GameObject[] {
        if (gameService.getPlayerSession().foundKey) {
            return [
                new GuardRoomItem(),
                new GuardDoorItem(),
                new GuardCharacter(),
                new KeyItem(),
                new MapItem(),
            ];
        }
        return [
            new GuardRoomItem(),
            new GuardDoorItem(),
            new GuardCharacter(),
            new MapItem(),
        ];
    }

    public actions(): SyncOrAsync<Action[]> {
        if (gameService.getPlayerSession().openedExitDoor) {
            return [
                new ExamineAction(),
                new SimpleAction("south", "Go South"),
                new SimpleAction("north", "Go North"),
                new UseMapAction(),
                new TakeAction(),
                new UseKeyAction(),
                new InventoryAction(),
            ];
        }
        else if (gameService.getPlayerSession().ownsKey) {
            return [
                new ExamineAction(),
                new SimpleAction("south", "Go South"),
                new UseMapAction(),
                new TakeAction(),
                new UseKeyAction(),
                new InventoryAction(),
            ];
        }
        else if (gameService.getPlayerSession().foundKey) {
            return [
                new ExamineAction(),
                new SimpleAction("south", "Go South"),
                new UseMapAction(),
                new TakeAction(),
                new InventoryAction(),
            ];
        }
        else if (gameService.getPlayerSession().defeatedGuard) {
            return [
                new ExamineAction(),
                new SimpleAction("south", "Go South"),
                new UseMapAction(),
                new InventoryAction(),
            ];
        }
        else {
            return [
                new ExamineAction(),
                new SimpleAction("south", "Go South"),
                new TalkAction(),
                new UseMapAction(),
                new InventoryAction(),
            ];
        }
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
        else if (alias === "north" && gameService.getPlayerSession().savedPrisoner) {
            const room: Room = new SecretOutroRoom();

            gameService.getPlayerSession().currentRoom = room.alias;

            return room.examine();
        }
        else if (alias === "north") {
            const room: Room = new OutroRoom();

            gameService.getPlayerSession().currentRoom = room.alias;

            return room.examine();
        }
        else {
            return undefined;
        }
    }
}
