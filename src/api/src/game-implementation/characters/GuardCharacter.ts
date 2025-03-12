import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { TalkActionResult } from "../../game-base/actionResults/TalkActionResult";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { Examine } from "../../game-base/actions/ExamineAction";
import { TalkChoice } from "../../game-base/actions/TalkAction";
import { Character } from "../../game-base/gameObjects/Character";
import { gameService } from "../../global";

export class GuardCharacter extends Character implements Examine {
    public static readonly Alias: string = "guard";

    public constructor() {
        super(GuardCharacter.Alias);
    }

    public name(): SyncOrAsync<string> {
        return "Guard";
    }

    public talk(choiceId?: number): ActionResult | undefined {
        gameService.getPlayerSession().talkingToGuard = true;
        if (choiceId === 1) {
            return new TalkActionResult(
                this,
                [
                    "You: Wait, I just want to talk!",
                    "Guard: Fine, speak.",
                ],
                [
                    new TalkChoice(3, "Can I please leave this place?"),
                    new TalkChoice(4, "What's that behind you?"),
                    new TalkChoice(2, "I'm leaving"),
                ]
            );
        }
        if (choiceId === 2) {
            gameService.getPlayerSession().talkingToGuard = false;
            return new TextActionResult(
                [
                    "You: I'm leaving",
                    "Guard: Good, because no one is going through this door while I'm guarding it!",
                ]
            );
        }
        if (choiceId === 3) {
            return new TalkActionResult(
                this,
                [
                    "You: Can I please leave this place?",
                    "Guard: NO! No one leaves this place while I'm on guard duty!",
                ],
                [
                    new TalkChoice(5, "Is there anything I can do to pursuade you?"),
                    new TalkChoice(2, "I'm leaving"),
                ]
            );
        }
        if (choiceId === 4) {
            return new TalkActionResult(
                this,
                [
                    "You: What's that behind you?",
                    "Guard: Nice try, but you can't fool me that easily.",
                ],
                [
                    new TalkChoice(3, "Can I please leave this place?"),
                    new TalkChoice(4, "What's that behind you?"),
                    new TalkChoice(2, "I'm leaving"),
                ]
            );
        }
        if (choiceId === 5) {
            return new TalkActionResult(
                this,
                [
                    "You: Is there anything I can do to pursuade you?",
                    "Guard: No, but I'm rather thirsty.",
                ],
                [
                    new TalkChoice(6, "Why don't you get something from the lounge?"),
                    new TalkChoice(2, "I'm leaving"),
                ]
            );
        }
        if (choiceId === 6) {
            return new TalkActionResult(
                this,
                [
                    "You: Well, why dont you get something from the lounge?",
                    "You: And while you're away I can guard the door for you!",
                    "Guard: Well that's very- WAIT A MINUTE! If I get coffee you probably are going to try to escape! ",
                ],
                [
                    new TalkChoice(7, "No, I'm not. Pinky swear."),
                    new TalkChoice(2, "I'm leaving"),
                ]
            );
        }
        if (choiceId === 7) {
            return new TalkActionResult(
                this,
                [
                    "You: No, I'm not going to try to escape, I promise. Pinky swear.",
                    "Well, even if I want to get coffee, I'm not allowed to leave my post.",
                    "Guard: Hmm....",
                    "Guard: Maybe we can arrange something.",
                ],
                [
                    new TalkChoice(8, "What is it?"),
                    new TalkChoice(2, "I'm leaving"),
                ]
            );
        }
        if (choiceId === 8) {
            gameService.getPlayerSession().knowsAboutCoffee = true;
            return new TalkActionResult(
                this,
                [
                    "You: Really? What is it?",
                    "Guard: If you can get me some coffee, maybe I will let you leave.",
                ],
                [
                    new TalkChoice(9, "Why coffee?"),
                    new TalkChoice(10, "I'm leaving"),
                ]
            );
        }
        if (choiceId === 9) {
            return new TalkActionResult(
                this,
                [
                    "You: Why do you want coffee?",
                    "Guard: DON'T JUDGE ME!",
                    "Guard: I just wants some coffee, because not only do I really like coffee, ",
                    "Guard: It also helps to keep me awake during the long hours! ",
                ],
                [
                    new TalkChoice(9, "Why coffee?"),
                    new TalkChoice(10, "I'm leaving"),
                ]
            );
        }
        if (choiceId === 10) {
            gameService.getPlayerSession().talkingToGuard = false;
            return new TextActionResult(
                [
                    "You: Ok, I will be right back with your coffee.",
                    "Guard: Don't forget, I want my coffee black—no sugar and no milk!",
                ]
            );
        }
        else if (gameService.getPlayerSession().knowsAboutCoffee) {
            const choices: TalkChoice[] = [
                new TalkChoice(10, "I'm leaving"),
            ];
            if (gameService.getPlayerSession().ownsCoffee) {
                choices.push(new TalkChoice(11, "Here is some coffee."));
            }
            return new TalkActionResult(
                this,
                [
                    "You: Hello. I'm back",
                    "Guard: Did you get my coffee?",
                ],
                choices
            );
        }
        return new TalkActionResult(
            this,
            [
                "You tried talking to the guard",
                "You: Hello.",
                "Guard: Stop right there you criminal scum!",
            ],
            [
                new TalkChoice(1, "Wait, I just want to talk!"),
                new TalkChoice(2, "I'm leaving"),
            ]
        );
    }

    public images(): string[] {
        return ["GuardRoomTalk"];
    }

    public examine(): ActionResult | undefined {
        return new TextActionResult([
            "You examined the other person in the room. He looks very big and strong", "and because he is standing in front of the exit you assume he is a guard.",
        ]);
    }
}
