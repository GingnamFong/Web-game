import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { Action } from "../../game-base/actions/Action";
import { ExamineAction } from "../../game-base/actions/ExamineAction";
import { Simple, SimpleAction } from "../../game-base/actions/SimpleAction";
import { GameObject } from "../../game-base/gameObjects/GameObject";
import { Room } from "../../game-base/gameObjects/Room";
import { gameService } from "../../global";
import { GetCoffeeAction } from "../actions/GetCoffeeAction";
import { InventoryAction } from "../actions/InventoryAction";
import { TakeAction } from "../actions/TakeAction";
import { UseMapAction } from "../actions/UseMapAction";
import { CabinetItem } from "../items/CabinetItem";
import { CoffeeMachineItem } from "../items/CoffeeMachineItem";
import { GarbageCanItem } from "../items/GarbageCanItem";
import { HoneyItem } from "../items/HoneyItem";
import { LoungeRoomItem } from "../items/LoungeRoomItem";
import { MapItem } from "../items/MapItem";
import { MilkItem } from "../items/MilkItem";
import { PaperItem } from "../items/PaperItem";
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
        if (gameService.getPlayerSession().openedCabinet || gameService.getPlayerSession().examinedGarbageCan) {
            return [
                new ExamineAction(),
                new GetCoffeeAction(),
                new SimpleAction("west", "Go West"),
                new TakeAction(),
                new UseMapAction(),
                new InventoryAction(),
            ];
        }
        return [
            new ExamineAction(),
            new GetCoffeeAction(),
            new SimpleAction("west", "Go West"),
            new UseMapAction(),
            new InventoryAction(),
        ];
    }

    public objects(): SyncOrAsync<GameObject[]> {
        if (gameService.getPlayerSession().openedCabinet && gameService.getPlayerSession().examinedGarbageCan) {
            return [
                new LoungeRoomItem(),
                new CoffeeMachineItem(),
                new GarbageCanItem(),
                new PaperItem(),
                new CabinetItem(),
                new SugarItem(),
                new HoneyItem(),
                new MilkItem(),
                new MapItem(),
            ];
        }
        else if (gameService.getPlayerSession().openedCabinet) {
            return [
                new LoungeRoomItem(),
                new CoffeeMachineItem(),
                new GarbageCanItem(),
                new CabinetItem(),
                new SugarItem(),
                new HoneyItem(),
                new MilkItem(),
                new MapItem(),
            ];
        }
        else if (gameService.getPlayerSession().foundCabinet && gameService.getPlayerSession().examinedGarbageCan) {
            return [
                new LoungeRoomItem(),
                new CoffeeMachineItem(),
                new GarbageCanItem(),
                new PaperItem(),
                new CabinetItem(),
                new MapItem(),
            ];
        }
        else if (gameService.getPlayerSession().foundCabinet) {
            return [
                new LoungeRoomItem(),
                new CoffeeMachineItem(),
                new GarbageCanItem(),
                new CabinetItem(),
                new MapItem(),
            ];
        }
        else if (gameService.getPlayerSession().examinedGarbageCan) {
            return [
                new LoungeRoomItem(),
                new CoffeeMachineItem(),
                new GarbageCanItem(),
                new PaperItem(),
                new MapItem(),
            ];
        }
        else {
            return [
                new LoungeRoomItem(),
                new CoffeeMachineItem(),
                new GarbageCanItem(),
                new MapItem(),
            ];
        }
    }

    public examine(): ActionResult | undefined {
        return new TextActionResult([
            "You have now entered the lounge room.",
        ]);
    }

    public simple(alias: string): ActionResult | undefined {
        if (alias === "west") {
            const room: Room = new ResearchRoom();

            gameService.getPlayerSession().currentRoom = room.alias;

            return room.examine();
        }
        else {
            return undefined;
        }
    }
}
