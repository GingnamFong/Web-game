import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { Action } from "../../game-base/actions/Action";
import { ExamineAction } from "../../game-base/actions/ExamineAction";
import { Simple, SimpleAction } from "../../game-base/actions/SimpleAction";
import { GameObject } from "../../game-base/gameObjects/GameObject";
import { Room } from "../../game-base/gameObjects/Room";
import { gameService } from "../../global";
import { TakeAction } from "../actions/TakeAction";
import { CabinetItem } from "../items/CabinetItem";
import { CoffeeMachineItem } from "../items/CoffeeMachineItem";
import { HoneyItem } from "../items/HoneyItem";
import { LoungeRoomItem } from "../items/LoungeRoomItem";
import { MilkItem } from "../items/MilkItem";
import { SugarItem } from "../items/SugarItem";
import { ResearchRoom } from "./ResearchRoom";

export class LoungeRoom extends Room implements Simple {
    public static readonly Alias: string = "loungeRoom";

    public constructor() {
        super(LoungeRoom.Alias);
    }

    public name(): string {
        return "Lounge Room";
    }

    public images(): string[] {
        return ["LoungeRoom"];
    }

    public actions(): SyncOrAsync<Action[]> {
        if (gameService.getPlayerSession().openedCabinet) {
            return [
                new ExamineAction(),
                new SimpleAction("south", "Go South"),
                new TakeAction(),
            ];
        }
        return [
            new ExamineAction(),
            new SimpleAction("south", "Go South"),
        ];
    }

    public objects(): SyncOrAsync<GameObject[]> {
        if (gameService.getPlayerSession().openedCabinet) {
            return [
                new LoungeRoomItem(),
                new CoffeeMachineItem(),
                new CabinetItem(),
                new SugarItem(),
                new HoneyItem(),
                new MilkItem(),
            ];
        }
        else if (gameService.getPlayerSession().foundCabinet) {
            return [
                new LoungeRoomItem(),
                new CoffeeMachineItem(),
                new CabinetItem(),
            ];
        }
        else {
            return [
                new LoungeRoomItem(),
                new CoffeeMachineItem(),
            ];
        }
    }

    public examine(): ActionResult | undefined {
        return new TextActionResult([
            "You have now entered the lounge room.",
        ]);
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
