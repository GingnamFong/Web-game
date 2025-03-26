import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { Action } from "../../game-base/actions/Action";
import { introData } from "../../game-base/data/introData";
import { Simple, SimpleAction } from "../../game-base/actions/SimpleAction";
import { Room } from "../../game-base/gameObjects/Room";
import { gameService } from "../../global";
import { BeginRoom } from "./BeginRoom";

export class IntroRoom extends Room implements Simple {
    public static readonly Alias: string = "introRoom";

    public constructor() {
        super(IntroRoom.Alias);
    }

    public name(): string {
        return "Introduction";
    }

    public images(): string[] {
        return [introData[gameService.getPlayerSession().currentFrame].image];
    }

    public actions(): Action[] {
        return [
            // new ExamineAction(),
            new SimpleAction("next-scene", "Next"),
            new SimpleAction("start-game", "Skip Introduction")];
    }

    public examine(): ActionResult | undefined {
        return new TextActionResult([
            // "<audio autoplay><source src='public/assets/audios/walking.wav' type='audio/wav'></audio>",
            "You are on your way to a party you have been invited to.",
            "The weather is nice, you are in a good mood.",
        ]);
    }

    public simple(alias: string): ActionResult | undefined {
        if (alias === "start-game") {
            const room: Room = new BeginRoom();
            gameService.getPlayerSession().currentRoom = room.alias;
            return room.examine();
        }
        else if (alias === "next-scene") {
            gameService.getPlayerSession().currentFrame++;

            // Controleer of we niet buiten de array gaan
            if (gameService.getPlayerSession().currentFrame >= introData.length) {
                const room: Room = new BeginRoom();
                gameService.getPlayerSession().currentRoom = room.alias;
                gameService.getPlayerSession().introClear = true;
                return room.examine();
            }
            else {
                // Toon de juiste afbeelding en tekst voor het volgende frame
                gameService.getPlayerSession().currentFrameImage = introData[gameService.getPlayerSession().currentFrame].image;
                return new TextActionResult(introData[gameService.getPlayerSession().currentFrame].text);
            }
        }
        else {
            return undefined;
        }
    }
}
