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
import { ScientistCharacter } from "../characters/ScientistCharacter";
import { GuardRoom } from "../rooms/GuardRoom";
import { GuardRoomItem } from "../items/GuardRoomItem";
import { StorageRoom } from "../rooms/StorageRoom";
import { StorageRoomItem } from "../items/StorageRoomItem";
import { PlantItem } from "../items/PlantItem";
import { TakeAction } from "../actions/TakeAction";
import { ChemicalItem } from "../items/ChemicalItem";
import { IntroRoom } from "../rooms/IntroRoom";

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
        this.registerGameObject(IntroRoom);
        this.registerGameObject(StartupRoom);
        this.registerGameObject(BeginRoom);
        this.registerGameObject(ResearchRoom);
        this.registerGameObject(GuardRoom);
        this.registerGameObject(StorageRoom);

        // Items
        this.registerGameObject(BeginRoomItem);
        this.registerGameObject(DoorItem);
        this.registerGameObject(ResearchRoomItem);
        this.registerGameObject(GuardRoomItem);
        this.registerGameObject(StorageRoomItem);
        this.registerGameObject(PlantItem);
        this.registerGameObject(ChemicalItem);

        // Characters
        this.registerGameObject(ScientistCharacter);

        // Actions
        this.registerAction(UseCodeAction);
        this.registerAction(TakeAction);
    }

    /**
     * @inheritdoc
     */
    public createNewPlayerSession(): PlayerSession {
        return {
            currentRoom: StartupRoom.Alias,
            inventory: [],
            foundCode: false,
            foundPlant: false,
            openedDoor: false,
            BeginKamerClear: false,
            talkingToScientist: false,
            knowsAboutIngredients: false,
            ownsIngredient1: false,
            ownsIngredient2: false,
            ownsIngredient3: false,
            givenIngredient1: false,
            givenIngredient2: false,
            givenIngredient3: false,
            totalGivenIngredients: 0,
            currentFrame: 0,
            currentFrameImage: "",
            introClear: false,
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
