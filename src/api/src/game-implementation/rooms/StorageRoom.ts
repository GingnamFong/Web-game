import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { Room } from "../../game-base/gameObjects/Room";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { Action } from "../../game-base/actions/Action";
import { ExamineAction } from "../../game-base/actions/ExamineAction";
import { SimpleAction } from "../../game-base/actions/SimpleAction";
import { GameObject } from "../../game-base/gameObjects/GameObject";
import { StorageRoomItem } from "../items/StorageRoomItem";


export class StorageRoom extends Room {
    public static readonly Alias: "storageroom";

    public constructor() {
        super(StorageRoom.Alias);
    }
    public name(): SyncOrAsync<string> {
        return "Storage Room";
    }
    
    public images(): SyncOrAsync<string[]> {
        return ["StorageRoom"];
    }

      public actions(): SyncOrAsync<Action[]> {
            return [
                new ExamineAction(),
                new SimpleAction("East", "Go East"),
                
            ];
        }

    public examine(): ActionResult | undefined {
            return new TextActionResult(["You have now entered the Storage Room."]);
        }

    public objects(): SyncOrAsync<GameObject[]> {
        return [
            new StorageRoomItem(),
        ];
    }

}
    