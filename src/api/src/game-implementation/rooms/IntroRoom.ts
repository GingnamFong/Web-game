import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { Action } from "../../game-base/actions/Action";
import { ExamineAction } from "../../game-base/actions/ExamineAction";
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
        return gameService.getPlayerSession().currentFrame === 0 ? gameService.getPlayerSession().currentFrameImage = ["Street1"] : gameService.getPlayerSession().currentFrameImage;
    }

    public actions(): Action[] {
        return [
            new ExamineAction(),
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

            if (gameService.getPlayerSession().currentFrame === 1) {
                gameService.getPlayerSession().currentFrameImage = ["Party"];
                return new TextActionResult([
                    // "<audio autoplay><source src='public/assets/audios/test.wav' type='audio/wav'></audio>",
                    "Loud music, people are laughing.",
                    "You grab a drink.",
                    "You take a drink and join the fun",
                    "The night flies by. You had a good time, but now it's time to head home.",
                ]);
            }
            else if (gameService.getPlayerSession().currentFrame === 2) {
                gameService.getPlayerSession().currentFrameImage = ["Street2"];
                return new TextActionResult([
                    "You're on your way home but start feeling dizzy.",
                    "Something doesn't feel right.",
                ]);
            }
            else if (gameService.getPlayerSession().currentFrame === 3) {
                gameService.getPlayerSession().currentFrameImage = ["Street2-Blurry"];
                return new TextActionResult([
                    "Your vision is blurry. The ground feels uneven.",
                    "You can barely keep your balance.",
                ]);
            }
            else if (gameService.getPlayerSession().currentFrame === 4) {
                gameService.getPlayerSession().currentFrameImage = ["Street2-Dizzy"];
                return new TextActionResult([
                    "You feel your eyes getting heavy. Everything starts spinning.",
                    "Then...",
                    "Everything goes dark.",
                ]);
            }
            else if (gameService.getPlayerSession().currentFrame === 5) {
                gameService.getPlayerSession().currentFrameImage = ["Wakeup"];
                return new TextActionResult([
                    "You slowly wake up, confused and disoriented.",
                    "You don't remember what happened. Something feels off.",
                ]);
            }
            else if (gameService.getPlayerSession().currentFrame === 6) {
                gameService.getPlayerSession().currentFrameImage = ["Wakeup2"];
                return new TextActionResult([
                    "<span class='talk'><span class='player'>YOU:</span> Ugh, what happened?</span>",
                    "<span class='talk'><span class='player'>YOU:</span> I was just at the party. Why do I feel so strange?</span>",
                    "<span class='talk'><span class='player'>YOU:</span> Where am I? What's going on?</span>",
                ]);
            }
            else {
                const room: Room = new BeginRoom();

                gameService.getPlayerSession().currentRoom = room.alias;

                return room.examine();
            };
        }
        else {
            return undefined;
        }
    }
}
