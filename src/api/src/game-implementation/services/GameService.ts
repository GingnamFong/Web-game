import { BaseGameService } from "../../game-base/services/BaseGameService";
import { GameObject } from "../../game-base/gameObjects/GameObject";
import { StartupRoom } from "../rooms/StartupRoom";
import { BeginRoom } from "../rooms/BeginRoom";
import { PlayerSession } from "../types";
import { BeginRoomItem } from "../items/BeginRoomItem";
import { UseCodeAction } from "../actions/UseCodeAction";
import { DoorItem } from "../items/DoorItem";
import { ResearchRoom } from "../rooms/ResearchRoom";
import { ResearchRoomItem } from "../items/ResearchRoomItem";

/**
 * Implementation of the game service used to operate the game engine
 */
export class GameService extends BaseGameService<PlayerSession> {
    /**
     * Create a new instance of the game service
     */
    public constructor() {
        super("game");

        // Rooms
        this.registerGameObject(StartupRoom);
        this.registerGameObject(BeginRoom);
        this.registerGameObject(ResearchRoom);

        // Items
        this.registerGameObject(BeginRoomItem);
        this.registerGameObject(DoorItem);
        this.registerGameObject(ResearchRoomItem);

        // Actions
        this.registerAction(UseCodeAction);
    }

    /**
     * @inheritdoc
     */
    public createNewPlayerSession(): PlayerSession {
        return {
            currentRoom: StartupRoom.Alias,
            inventory: [],
            foundCode: false,
            openedDoor: false,
            BeginKamerClear: false,
        };
    }

    /**
     * Get the contents of the player inventory as a list of game objects instances
     *
     * @returns List of game object instances. Can be empty when no game objects were found.
     */
    public getGameObjectsFromInventory(): GameObject[] {
        return this.getGameObjectsByAliases(this.getPlayerSession().inventory);
    }
}
