import { BaseGameService } from "../../game-base/services/BaseGameService";
import { GameObject } from "../../game-base/gameObjects/GameObject";
import { StartupRoom } from "../rooms/StartupRoom";
import { BeginRoom } from "../rooms/BeginRoom";
import { PlayerSession } from "../types";
import { BeginRoomItem } from "../items/BeginRoomItem";
import { UseCodeAction } from "../actions/UseCodeAction";
import { BeginDoorItem } from "../items/BeginDoorItem";
import { ResearchRoom } from "../rooms/ResearchRoom";
import { ResearchRoomItem } from "../items/ResearchRoomItem";
import { ScientistCharacter } from "../characters/ScientistCharacter";
import { GuardRoom } from "../rooms/GuardRoom";
import { GuardRoomItem } from "../items/GuardRoomItem";
import { StorageRoom } from "../rooms/StorageRoom";
import { StorageRoomItem } from "../items/StorageRoomItem";
import { PlantItem } from "../items/PlantItem";
import { TakeAction } from "../actions/TakeAction";
import { IntroRoom } from "../rooms/IntroRoom";
import { InventoryAction } from "../actions/InventoryAction";
import { GuardCharacter } from "../characters/GuardCharacter";
import { GuardDoorItem } from "../items/GuardDoorItem";
import { LoungeRoom } from "../rooms/LoungeRoom";
import { LoungeRoomItem } from "../items/LoungeRoomItem";
import { CoffeeMachineItem } from "../items/CoffeeMachineItem";
import { CabinetItem } from "../items/CabinetItem";
import { SugarItem } from "../items/SugarItem";
import { HoneyItem } from "../items/HoneyItem";
import { MilkItem } from "../items/MilkItem";
import { MapItem } from "../items/MapItem";
import { UseMapAction } from "../actions/UseMapAction";
import { CoffeeMugItem } from "../items/CoffeeMugItem";
import { GetCoffeeAction } from "../actions/GetCoffeeAction";
import { KeyItem } from "../items/KeyItem";
import { UseKeyAction } from "../actions/UseKeyAction";
import { GameOverRoom } from "../rooms/GameOverRoom";
import { GarbageCanItem } from "../items/GarbageCanItem";
import { PaperItem } from "../items/PaperItem";
import { UseSwitchAction } from "../actions/UseSwitchAction";
import { SwitchItem } from "../items/SwitchItem";
import { SecretDungeonRoomItem } from "../items/SecretDungeonRoomItem";
import { SecretDungeonRoom } from "../rooms/SecretDungeonRoom";
import { PrisonerCharacter } from "../characters/PrisonerCharacter";
import { RestartRoom } from "../rooms/RestartRoom";
import { OutroRoom } from "../rooms/OutroRoom";
import { SecretOutroRoom } from "../rooms/SecretOutroRoom";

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
        this.registerGameObject(GameOverRoom);
        this.registerGameObject(BeginRoom);
        this.registerGameObject(ResearchRoom);
        this.registerGameObject(GuardRoom);
        this.registerGameObject(StorageRoom);
        this.registerGameObject(LoungeRoom);
        this.registerGameObject(SecretDungeonRoom);
        this.registerGameObject(OutroRoom);
        this.registerGameObject(SecretOutroRoom);
        this.registerGameObject(RestartRoom);

        // Items
        this.registerGameObject(BeginRoomItem);
        this.registerGameObject(BeginDoorItem);
        this.registerGameObject(ResearchRoomItem);
        this.registerGameObject(GuardRoomItem);
        this.registerGameObject(GuardDoorItem);
        this.registerGameObject(StorageRoomItem);
        this.registerGameObject(PlantItem);
        this.registerGameObject(LoungeRoomItem);
        this.registerGameObject(CoffeeMachineItem);
        this.registerGameObject(CabinetItem);
        this.registerGameObject(SugarItem);
        this.registerGameObject(HoneyItem);
        this.registerGameObject(MilkItem);
        this.registerGameObject(MapItem);
        this.registerGameObject(CoffeeMugItem);
        this.registerGameObject(KeyItem);
        this.registerGameObject(GarbageCanItem);
        this.registerGameObject(PaperItem);
        this.registerGameObject(SwitchItem);
        this.registerGameObject(SecretDungeonRoomItem);

        // Characters
        this.registerGameObject(ScientistCharacter);
        this.registerGameObject(GuardCharacter);
        this.registerGameObject(PrisonerCharacter);

        // Actions
        this.registerAction(UseCodeAction);
        this.registerAction(TakeAction);
        this.registerAction(UseMapAction);
        this.registerAction(GetCoffeeAction);
        this.registerAction(UseKeyAction);
        this.registerAction(InventoryAction);
        this.registerAction(UseSwitchAction);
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
            foundCabinet: false,
            foundMugs: false,
            foundKey: false,
            foundPaper: false,
            foundSwitch: false,
            openedDoor: false,
            openedExitDoor: false,
            openedSecretDoor: false,
            openedCabinet: false,
            BeginKamerClear: false,
            examinedGarbageCan: false,
            talkingToScientist: false,
            talkingToGuard: false,
            talkingToPrisoner: false,
            talkedWithPrisoner: false,
            knowsAboutIngredients: false,
            knowsAboutCoffee: false,
            knowsAboutSwitch: false,
            knowsAboutPrisoner: false,
            ownsCoffeeMug: false,
            ownsCoffee: false,
            ownsCoffeeWithSugar: false,
            ownsCoffeeWithMilk: false,
            ownsMixedCoffee: false,
            ownsIngredient1: false,
            ownsIngredient2: false,
            ownsIngredient3: false,
            ownsFalseIngredient1: false,
            ownsFalseIngredient2: false,
            ownsPotion: false,
            ownsKey: false,
            givenIngredient1: false,
            givenIngredient2: false,
            givenIngredient3: false,
            totalGivenIngredients: 0,
            currentFrame: 0,
            currentFrame2: 0,
            currentFrame3: 0,
            currentFrameImage: "",
            currentFrameImage2: "",
            currentFrameImage3: "",
            introClear: false,
            totalGivenCoffee: 0,
            defeatedGuard: false,
            helpedPrisoner: false,
            savedPrisoner: false,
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
