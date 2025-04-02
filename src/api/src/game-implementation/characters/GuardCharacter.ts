import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { TalkActionResult } from "../../game-base/actionResults/TalkActionResult";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { Examine } from "../../game-base/actions/ExamineAction";
import { TalkChoice } from "../../game-base/actions/TalkAction";
import { Character } from "../../game-base/gameObjects/Character";
import { Room } from "../../game-base/gameObjects/Room";
import { gameService } from "../../global";
import { GameOverRoom } from "../rooms/GameOverRoom";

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
        if (choiceId === 11) {
            const choices: TalkChoice[] = [
                new TalkChoice(10, "I'm leaving"),
            ];
            if (gameService.getPlayerSession().ownsCoffee && gameService.getPlayerSession().totalGivenCoffee !== 2) {
                choices.push(new TalkChoice(12, "Give Coffee"));
            }
            if (gameService.getPlayerSession().ownsCoffee && gameService.getPlayerSession().totalGivenCoffee === 2) {
                choices.push(new TalkChoice(19, "Here is some coffee."));
            }
            return new TalkActionResult(
                this,
                [
                    "You: Here, I got you some coffee.",
                    "Guard: Ahh! Took you long enough. Hand it over.",
                ],
                choices
            );
        }
        if (choiceId === 12) {
            gameService.getPlayerSession().ownsCoffee = false;
            gameService.getPlayerSession().totalGivenCoffee++;
            const choices: TalkChoice[] = [
                new TalkChoice(10, "I'm leaving"),
                new TalkChoice(13, "Can I leave now?"),
            ];
            return new TalkActionResult(
                this,
                [
                    "You gave the coffee to the guard.",
                    "The guard drank the whole cup",
                    "Guard: Ahh! Delicious I really needed that.",
                ],
                choices
            );
        }
        if (choiceId === 13) {
            const choices: TalkChoice[] = [
                new TalkChoice(10, "I'm leaving"),
                new TalkChoice(14, "But, you promised!"),
            ];
            return new TalkActionResult(
                this,
                [
                    "You: So, can I leave now?",
                    "Guard: Nope, no one is allowed to leave.",
                ],
                choices
            );
        }
        if (choiceId === 14) {
            const choices: TalkChoice[] = [
                new TalkChoice(10, "I'm leaving"),
                new TalkChoice(15, "I'm going to be stuck here forever?"),
            ];
            return new TalkActionResult(
                this,
                [
                    "You: What! But, you promised!",
                    "Guard: I said I would think about it.",
                    "Guard: And I decided it's a NO!",
                ],
                choices
            );
        }
        if (choiceId === 15) {
            const choices: TalkChoice[] = [
                new TalkChoice(10, "I'm leaving"),
                new TalkChoice(16, "And that's?"),
            ];
            return new TalkActionResult(
                this,
                [
                    "You: I'm going to be stuck here forever?",
                    "Guard: Hmmm...",
                    "Guard: Fine, I do have something.",
                ],
                choices
            );
        }
        if (choiceId === 16) {
            const choices: TalkChoice[] = [
                new TalkChoice(10, "I'm leaving"),
                new TalkChoice(17, "Again?"),
            ];
            return new TalkActionResult(
                this,
                [
                    "You: And that's",
                    "Guard: I want you to get me another coffee.",
                ],
                choices
            );
        }
        if (choiceId === 17) {
            const choices: TalkChoice[] = [
                new TalkChoice(10, "I'm leaving"),
                new TalkChoice(18, "Fine"),
            ];
            return new TalkActionResult(
                this,
                [
                    "You: Again? Really another coffee?",
                    "Guard: If you don't get me more coffee that's fine.",
                    "Guard: You can rot down for the rest of your life if you want to.",
                ],
                choices
            );
        }
        if (choiceId === 18) {
            const choices: TalkChoice[] = [
                new TalkChoice(10, "I'm leaving"),
            ];
            return new TalkActionResult(
                this,
                [
                    "You: Fine. I'll do it.",
                    "Guard: Good, now get me more coffee will you!",
                ],
                choices
            );
        }
        if (choiceId === 19) {
            gameService.getPlayerSession().ownsCoffee = false;
            gameService.getPlayerSession().totalGivenCoffee++;
            const choices: TalkChoice[] = [
                new TalkChoice(20, "Can I leave now?"),
            ];
            return new TalkActionResult(
                this,
                [
                    "You gave the coffee to the guard.",
                    "Guard: Ahh! Delicious I really needed that.",
                ],
                choices
            );
        }
        if (choiceId === 20) {
            const choices: TalkChoice[] = [
                new TalkChoice(21, "But, you promised!"),
            ];
            return new TalkActionResult(
                this,
                [
                    "You: So, can I leave now?",
                    "Guard: Nope, no one is allowed to leave.",
                ],
                choices
            );
        }
        if (choiceId === 21) {
            const choices: TalkChoice[] = [
                new TalkChoice(22, "Fine, I'll get you another coffee."),
            ];
            return new TalkActionResult(
                this,
                [
                    "You: What! But, you promised!",
                    "Guard: I said I would think about it.",
                    "Guard: And I decided it's a NO!",
                ],
                choices
            );
        }
        if (choiceId === 22) {
            const choices: TalkChoice[] = [
                new TalkChoice(23, "You don't need coffee?"),
            ];
            return new TalkActionResult(
                this,
                [
                    "You: Fine. I'll get you another coffee.",
                    "Guard: Who said I needed another coffee?",
                ],
                choices
            );
        }
        if (choiceId === 23) {
            const choices: TalkChoice[] = [
                new TalkChoice(24, "How do I leave then?"),
            ];
            return new TalkActionResult(
                this,
                [
                    "You: Wait, you don't need anymore coffee?",
                    "Guard: Nope, I had enough.",
                ],
                choices
            );
        }
        if (choiceId === 24) {
            const choices: TalkChoice[] = [
                new TalkChoice(25, "Continue"),
            ];
            return new TalkActionResult(
                this,
                [
                    "You: So wait, how do I leave?",
                    "Guard: You can't",
                    "You: .....",
                    "Guard: AHHAHAHHAHAHAHHAHAHAHAAHAHAHAHAHA!!!",
                ],
                choices
            );
        }
        if (choiceId === 25) {
            // TODO: Change this to the actual first room of the game
            const room: Room = new GameOverRoom();

            // Set the current room to the startup room
            gameService.getPlayerSession().currentRoom = room.alias;

            return room.examine();
        }
        if (choiceId === 26) {
            const choices: TalkChoice[] = [
                new TalkChoice(27, "Give 'Special' coffee"),
            ];
            return new TalkActionResult(
                this,
                [
                    "You: Here, got some coffee specifically for you",
                    "Guard: Ahh! Took you long enough. Hand it over.",
                ],
                choices
            );
        }
        if (choiceId === 27) {
            const choices: TalkChoice[] = [
                new TalkChoice(28, "What do you mean?"),
            ];
            return new TalkActionResult(
                this,
                [
                    "You gave the 'special'coffee to the guard.",
                    "The guard drank the whole cup",
                    "Guard: Ahh! Delicious I really needed that.",
                    "Guard: .....",
                    "Guard: Wait, a second.",
                    "Guard: .....",
                    "Guard: Something's off about this coffee.",
                ],
                choices
            );
        }
        if (choiceId === 28) {
            const choices: TalkChoice[] = [
                new TalkChoice(29, "Uh-Oh"),
            ];
            return new TalkActionResult(
                this,
                [
                    "You: What do you mean?",
                    "Guard: .....",
                    "Guard: Do I taste...",
                    "Guard: MILK!!!",
                ],
                choices
            );
        }
        if (choiceId === 29) {
            const choices: TalkChoice[] = [
                new TalkChoice(30, "Wait, I can explain!"),
            ];
            return new TalkActionResult(
                this,
                [
                    "You: Uh-Oh",
                    "Guard: I SAID NO SUGAR AND NO MILK!!!",
                ],
                choices
            );
        }
        if (choiceId === 30) {
            const choices: TalkChoice[] = [
                new TalkChoice(31, "NOOOO!"),
            ];
            return new TalkActionResult(
                this,
                [
                    "You: Wait, I can explain!",
                    "Guard: I GOING TO KEEP YOU HERE FOR A LOOOOOONG TIME!",
                    "Guard: YOU WILL REGRET EVERY WAKING MOMENT EVER MESSING WITH ME!",
                ],
                choices
            );
        }
        if (choiceId === 31) {
            gameService.getPlayerSession().talkingToGuard = false;
            gameService.getPlayerSession().defeatedGuard = true;
            return new TextActionResult(
                [
                    "<span class='talk'><span class='player'>You:</span> NOOOOO!</span>",
                    "<span class='talk'><span class='guard'>Guard:</span> I WILL...</span",
                    "<span class='talk'><span class='guard'>Guard:</span> i will...</span",
                    "<span class='talk'><span class='guard'>Guard:</span> ...get.....you...</span",
                    "<span class='talk'><span class='guard'>Guard:</span> .........</span",
                    "<span class='talk'>The guard fell asleep.</span>",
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
            gameService.getPlayerSession().talkingToGuard = true;
            const choices: TalkChoice[] = [
                new TalkChoice(10, "I'm leaving"),
            ];
            if (gameService.getPlayerSession().ownsCoffee) {
                choices.push(new TalkChoice(11, "Here is some coffee."));
            }
            if (gameService.getPlayerSession().ownsMixedCoffee) {
                choices.push(new TalkChoice(26, "Got some coffee."));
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
        if (gameService.getPlayerSession().defeatedGuard) {
            gameService.getPlayerSession().foundKey = true;
            return new TextActionResult([
                "You examined the guard again, he's laying on the floor asleep,", "but you notice he has a key in one of his pockets.",
            ]);
        }
        return new TextActionResult([
            "You examined the other person in the room. He looks very big and strong", "and because he is standing in front of the exit you assume he is a guard.",
        ]);
    }
}
