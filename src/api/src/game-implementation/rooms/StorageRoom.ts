import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { Room } from "../../game-base/gameObjects/Room";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { Action } from "../../game-base/actions/Action";
import { ExamineAction } from "../../game-base/actions/ExamineAction";
import { Simple, SimpleAction } from "../../game-base/actions/SimpleAction";
import { GameObject } from "../../game-base/gameObjects/GameObject";
import { StorageRoomItem } from "../items/StorageRoomItem";
import { gameService } from "../../global";
import { ResearchRoom } from "./ResearchRoom";
import { TakeAction } from "../actions/TakeAction";
import { CoffeeMugItem } from "../items/CoffeeMugItem";
// import { ChemicalItem } from "../items/ChemicalItem";
import { InventoryAction } from "../actions/InventoryAction";
import { UseSwitchAction } from "../actions/UseSwitchAction";
import { SwitchItem } from "../items/SwitchItem";
import { MapItem } from "../items/MapItem";
import { UseMapAction } from "../actions/UseMapAction";
import { SecretDungeonRoom } from "./SecretDungeonRoom";

export class StorageRoom extends Room implements Simple {
    public static readonly Alias: string = "StorageRoom";

    public constructor() {
        super(StorageRoom.Alias);
    }

    public name(): SyncOrAsync<string> {
        return "Storage Room";
    }

    public images(): SyncOrAsync<string[]> {
        if (gameService.getPlayerSession().openedSecretDoor) {
            return ["StorageRoomSecret"];
        }
        return ["StorageRoom"];
    }

    public examine(): ActionResult | undefined {
        return new TextActionResult(["You have now entered the Storage Room."]);
    }

    public objects(): SyncOrAsync<GameObject[]> {
        if (gameService.getPlayerSession().foundMugs && gameService.getPlayerSession().foundSwitch) {
            return [
                new StorageRoomItem(),
                new CoffeeMugItem(),
                new SwitchItem(),
                new MapItem(),
            ];
        }
        else if (gameService.getPlayerSession().foundMugs) {
            return [
                new StorageRoomItem(),
                new CoffeeMugItem(),
                new MapItem(),
            ];
        }
        else if (gameService.getPlayerSession().foundSwitch) {
            return [
                new StorageRoomItem(),
                new SwitchItem(),
                new MapItem(),
            ];
        }
        else {
            return [
                new StorageRoomItem(),
                new MapItem(),
            ];
        }
    }

    public actions(): SyncOrAsync<Action[]> {
        if (gameService.getPlayerSession().openedSecretDoor && gameService.getPlayerSession().foundMugs) {
            return [
                new ExamineAction(),
                new UseSwitchAction(),
                new TakeAction(),
                new SimpleAction("east", "Go East"),
                new SimpleAction("down", "Go Down"),
                new UseMapAction(),
                new InventoryAction(),
            ];
        }
        else if (gameService.getPlayerSession().openedSecretDoor) {
            return [
                new ExamineAction(),
                new UseSwitchAction(),
                new SimpleAction("east", "Go East"),
                new SimpleAction("down", "Go Down"),
                new UseMapAction(),
                new InventoryAction(),
            ];
        }
        else if (gameService.getPlayerSession().foundSwitch && gameService.getPlayerSession().foundMugs) {
            return [
                new ExamineAction(),
                new UseSwitchAction(),
                new TakeAction(),
                new SimpleAction("east", "Go East"),
                new UseMapAction(),
                new InventoryAction(),
            ];
        }
        else if (gameService.getPlayerSession().foundSwitch) {
            return [
                new ExamineAction(),
                new UseSwitchAction(),
                new SimpleAction("east", "Go East"),
                new UseMapAction(),
                new InventoryAction(),
            ];
        }
        else if (gameService.getPlayerSession().foundMugs) {
            return [
                new ExamineAction(),
                new TakeAction(),
                new SimpleAction("east", "Go East"),
                new UseMapAction(),
                new InventoryAction(),
            ];
        }
        return [
            new ExamineAction(),
            new SimpleAction("east", "Go East"),
            new UseMapAction(),
            new InventoryAction(),
        ];
    }

    public simple(alias: string): ActionResult | undefined {
        if (alias === "east") {
            const room: Room = new ResearchRoom();

            gameService.getPlayerSession().currentRoom = room.alias;

            return room.examine();
        }
        if (alias === "down") {
            const room: Room = new SecretDungeonRoom();

            gameService.getPlayerSession().currentRoom = room.alias;

            return room.examine();
        }
        else {
            return undefined;
        }
    }
}
