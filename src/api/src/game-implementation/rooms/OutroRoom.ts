import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { Action } from "../../game-base/actions/Action";
import { Simple, SimpleAction } from "../../game-base/actions/SimpleAction";
import { Room } from "../../game-base/gameObjects/Room";
import { gameService } from "../../global";
import { BeginRoom } from "./BeginRoom";
import { RestartRoom } from "./RestartRoom";
import { endingData } from "../../game-base/data/endingData";

export class OutroRoom extends Room implements Simple {
    public static readonly Alias: string = "Outro Room";

    public constructor() {
        super(OutroRoom.Alias);
    }

    public name(): string {
        return "Outro";
    }

    public images(): string[] {
        return [endingData[gameService.getPlayerSession().currentFrame2].image];
    }

    public actions(): Action[] {
        return [
            new SimpleAction("next-scene", "Next"),
            new SimpleAction("skip-ending", "Skip Ending")];
    }

    public examine(): ActionResult | undefined {
        return new TextActionResult([
            // "<audio autoplay><source src='public/assets/audios/walking.wav' type='audio/wav'></audio>",
            "You ran out of the lab and looked at the beautiful view that's ahead of you.",
            "You: Yes! I escaped!",
        ]);
    }

    public simple(alias: string): ActionResult | undefined {
        if (alias === "skip-ending") {
            const room: Room = new RestartRoom();
            gameService.getPlayerSession().currentRoom = room.alias;
            return room.examine();
        }
        else if (alias === "next-scene") {
            gameService.getPlayerSession().currentFrame2++;

            // Controleer of we niet buiten de array gaan
            if (gameService.getPlayerSession().currentFrame2 >= endingData.length) {
                const room: Room = new BeginRoom();
                gameService.getPlayerSession().currentRoom = room.alias;
                return room.examine();
            }
            else {
                // Toon de juiste afbeelding en tekst voor het volgende frame
                gameService.getPlayerSession().currentFrameImage2 = endingData[gameService.getPlayerSession().currentFrame2].image;
                return new TextActionResult(endingData[gameService.getPlayerSession().currentFrame2].text);
            }
        }
        else {
            return undefined;
        }
    }
}
