import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { Action } from "../../game-base/actions/Action";
import { Simple, SimpleAction } from "../../game-base/actions/SimpleAction";
import { Room } from "../../game-base/gameObjects/Room";
import { gameService } from "../../global";
import { StartupRoom } from "./StartupRoom";

/**
 * Implemention of the startup room
 *
 * @remarks Used as the first room for new player sessions.
 */
export class RestartRoom extends Room implements Simple {
    /** Alias of this room */
    public static readonly Alias: string = "reset";

    /**
     * Create a new instance of this room
     */
    public constructor() {
        super(RestartRoom.Alias);
    }

    /**
     * @inheritdoc
     */
    public name(): string {
        return " ";
    }

    /**
     * @inheritdoc
     */
    public images(): string[] {
        return ["Escaped"];
    }

    /**
     * @inheritdoc
     */
    public actions(): Action[] {
        return [new SimpleAction("reset", "Reset Game")];
    }

    /**
     * @inheritdoc
     */
    public examine(): ActionResult | undefined {
        return new TextActionResult(["This is the end! Thank you for playing our game!"]);
    }

    /**
     * @inheritdoc
     */
    public simple(alias: string): ActionResult | undefined {
        if (alias === "reset") {
            gameService.getPlayerSession().foundCode = false;
            gameService.getPlayerSession().foundPlant = false;
            gameService.getPlayerSession().foundCabinet = false;
            gameService.getPlayerSession().foundKey = false;
            gameService.getPlayerSession().foundMugs = false;
            gameService.getPlayerSession().foundPaper = false;
            gameService.getPlayerSession().foundSwitch = false;
            gameService.getPlayerSession().openedDoor = false;
            gameService.getPlayerSession().openedSecretDoor = false;
            gameService.getPlayerSession().openedExitDoor = false;
            gameService.getPlayerSession().openedCabinet = false;
            gameService.getPlayerSession().BeginKamerClear = false;
            gameService.getPlayerSession().examinedGarbageCan = false;
            gameService.getPlayerSession().talkingToGuard = false;
            gameService.getPlayerSession().talkingToScientist = false;
            gameService.getPlayerSession().talkingToPrisoner = false;
            gameService.getPlayerSession().talkedWithPrisoner = false;
            gameService.getPlayerSession().knowsAboutIngredients = false;
            gameService.getPlayerSession().knowsAboutCoffee = false;
            gameService.getPlayerSession().knowsAboutSwitch = false;
            gameService.getPlayerSession().knowsAboutPrisoner = false;
            gameService.getPlayerSession().ownsCoffee = false;
            gameService.getPlayerSession().ownsCoffeeWithMilk = false;
            gameService.getPlayerSession().ownsCoffeeWithSugar = false;
            gameService.getPlayerSession().ownsCoffeeMug = false;
            gameService.getPlayerSession().ownsFalseIngredient1 = false;
            gameService.getPlayerSession().ownsFalseIngredient2 = false;
            gameService.getPlayerSession().ownsIngredient1 = false;
            gameService.getPlayerSession().ownsIngredient2 = false;
            gameService.getPlayerSession().ownsIngredient3 = false;
            gameService.getPlayerSession().ownsPotion = false;
            gameService.getPlayerSession().ownsKey = false;
            gameService.getPlayerSession().givenIngredient1 = false;
            gameService.getPlayerSession().givenIngredient2 = false;
            gameService.getPlayerSession().givenIngredient3 = false;
            gameService.getPlayerSession().totalGivenIngredients = 0;
            gameService.getPlayerSession().totalGivenCoffee = 0;
            gameService.getPlayerSession().currentFrame = 0;
            gameService.getPlayerSession().currentFrame2 = 0;
            gameService.getPlayerSession().currentFrameImage = "";
            gameService.getPlayerSession().currentFrameImage2 = "";
            gameService.getPlayerSession().introClear = false;
            gameService.getPlayerSession().defeatedGuard = false;
            gameService.getPlayerSession().openedExitDoor = false;
            gameService.getPlayerSession().savedPrisoner = false;
            gameService.getPlayerSession().helpedPrisoner = false;
            // TODO: Change this to the actual first room of the game
            const room: Room = new StartupRoom();

            // Set the current room to the startup room
            gameService.getPlayerSession().currentRoom = room.alias;

            return room.examine();
        }

        return undefined;
    }
}
