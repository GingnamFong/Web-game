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
import { ChemicalItem } from "../items/ChemicalItem";
import { InventoryAction } from "../actions/InventoryAction";

export class StorageRoom extends Room implements Simple {
    public static readonly Alias: string = "StorageRoom";

    public constructor() {
        super(StorageRoom.Alias);
    }

    public name(): SyncOrAsync<string> {
        return "Storage Room";
    }

    public images(): SyncOrAsync<string[]> {
        return ["StorageRoom"];
    }

    public examine(): ActionResult | undefined {
        return new TextActionResult(["You have now entered the Storage Room."]);
    }

    public objects(): SyncOrAsync<GameObject[]> {
        if (gameService.getPlayerSession().foundMugs && gameService.getPlayerSession().foundChemical) {
            return [
                new StorageRoomItem(),
                new CoffeeMugItem(),
                new ChemicalItem(),
            ];
        }
        else if (gameService.getPlayerSession().foundMugs) {
            return [
                new StorageRoomItem(),
                new CoffeeMugItem(),
            ];
        }
        else if (gameService.getPlayerSession().foundChemical) {
            return [
                new StorageRoomItem(),
                new ChemicalItem(),
            ];
        }
        else {
            return [
                new StorageRoomItem(),
            ];
        }
    }

    public actions(): SyncOrAsync<Action[]> {
        if (gameService.getPlayerSession().foundChemical || gameService.getPlayerSession().foundMugs) {
            return [
                new ExamineAction(),
                new TakeAction(),
                new SimpleAction("east", "Go East"),
                new InventoryAction(),
            ];
        }
        return [
            new ExamineAction(),
            new SimpleAction("east", "Go East"),
            new InventoryAction(),
        ];
    }

    public simple(alias: string): ActionResult | undefined {
        if (alias === "east") {
            const room: Room = new ResearchRoom();

            gameService.getPlayerSession().currentRoom = room.alias;

            return room.examine();
        }
        else {
            return undefined;
        }
    }
}
