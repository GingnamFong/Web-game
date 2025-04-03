import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { Room } from "../../game-base/gameObjects/Room";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { Action } from "../../game-base/actions/Action";
import { ExamineAction } from "../../game-base/actions/ExamineAction";
import { Simple, SimpleAction } from "../../game-base/actions/SimpleAction";
import { GameObject } from "../../game-base/gameObjects/GameObject";
import { gameService } from "../../global";
import { UseMapAction } from "../actions/UseMapAction";
import { StorageRoom } from "./StorageRoom";
import { SecretDungeonRoomItem } from "../items/SecretDungeonRoomItem";
import { TalkAction } from "../../game-base/actions/TalkAction";
import { PrisonerCharacter } from "../characters/PrisonerCharacter";
import { InventoryAction } from "../actions/InventoryAction";

export class SecretDungeonRoom extends Room implements Simple {
    public static readonly Alias: string = "SecretDungeonRoom";

    public constructor() {
        super(SecretDungeonRoom.Alias);
    }

    public name(): SyncOrAsync<string> {
        return "Secret Dungeon";
    }

    public images(): SyncOrAsync<string[]> {
        if (gameService.getPlayerSession().talkingToPrisoner) {
            return ["SecretDungeonTalk"];
        }
        else {
            return ["SecretDungeon"];
        }
    }

    public examine(): ActionResult | undefined {
        return new TextActionResult(["You have now entered the Secret Dungeons."]);
    }

    public objects(): GameObject[] {
        if (gameService.getPlayerSession().knowsAboutPrisoner) {
            return [
                new SecretDungeonRoomItem(),
                new PrisonerCharacter(),
            ];
        }
        return [
            new SecretDungeonRoomItem(),
        ];
    }

    public actions(): SyncOrAsync<Action[]> {
        if (gameService.getPlayerSession().savedPrisoner) {
            return [
                new ExamineAction(),
                new SimpleAction("back", "Go Back"),
                new UseMapAction(),
                new InventoryAction(),
            ];
        }
        if (gameService.getPlayerSession().knowsAboutPrisoner) {
            return [
                new ExamineAction(),
                new TalkAction(),
                new SimpleAction("back", "Go Back"),
                new UseMapAction(),
                new InventoryAction(),
            ];
        }
        return [
            new ExamineAction(),
            new SimpleAction("back", "Go Back"),
            new UseMapAction(),
            new InventoryAction(),
        ];
    }

    public simple(alias: string): ActionResult | undefined {
        if (alias === "back") {
            const room: Room = new StorageRoom();

            gameService.getPlayerSession().currentRoom = room.alias;

            return room.examine();
        }
        else {
            return undefined;
        }
    }
}
