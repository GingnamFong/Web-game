import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { Action } from "../../game-base/actions/Action";
import { Simple, SimpleAction } from "../../game-base/actions/SimpleAction";
import { Room } from "../../game-base/gameObjects/Room";
import { gameService } from "../../global";
import { RestartRoom } from "./RestartRoom";
import { secretEndingData } from "../../game-base/data/secretEndingData";

export class SecretOutroRoom extends Room implements Simple {
    public static readonly Alias: string = "Secret Outro Room";

    public constructor() {
        super(SecretOutroRoom.Alias);
    }

    public name(): string {
        return "Freedom?";
    }

    public images(): string[] {
        return [secretEndingData[gameService.getPlayerSession().currentFrame3].image];
    }

    public actions(): Action[] {
        return [
            new SimpleAction("next-scene", "Next"),
            new SimpleAction("skip-ending", "Skip Ending")];
    }

    public examine(): ActionResult | undefined {
        return new TextActionResult([
            "You are running from the lab.",
        ]);
    }

    public simple(alias: string): ActionResult | undefined {
        if (alias === "skip-ending") {
            const room: Room = new RestartRoom();
            gameService.getPlayerSession().currentRoom = room.alias;
            return room.examine();
        }
        else if (alias === "next-scene") {
            gameService.getPlayerSession().currentFrame3++;

            // Controleer of we niet buiten de array gaan
            if (gameService.getPlayerSession().currentFrame3 >= secretEndingData.length) {
                const room: Room = new RestartRoom();
                gameService.getPlayerSession().currentRoom = room.alias;
                return room.examine();
            }
            else {
                // Toon de juiste afbeelding en tekst voor het volgende frame
                gameService.getPlayerSession().currentFrameImage3 = secretEndingData[gameService.getPlayerSession().currentFrame3].image;
                return new TextActionResult(secretEndingData[gameService.getPlayerSession().currentFrame3].text);
            }
        }
        else {
            return undefined;
        }
    }
}
