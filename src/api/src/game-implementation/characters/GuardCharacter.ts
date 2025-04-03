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
    // "<span class='talk'><span class='player'>You:</span> </span>",
    // "<span class='talk'><span class='guard'>Guard:</span> </span>",

    public talk(choiceId?: number): ActionResult | undefined {
        gameService.getPlayerSession().talkingToGuard = true;
        if (choiceId === 1) {
            return new TalkActionResult(
                this,
                [
                    "<span class='talk'><span class='player'>You:</span> Wait, I just want to talk!</span>",
                    "<span class='talk'><span class='guard'>Guard:</span> Fine, speak.</span>",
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
                    "<span class='talk'><span class='player'>You:</span> I'm leaving.</span>",
                    "<span class='talk'><span class='guard'>Guard:</span> Good, because no one is going through this door while I'm guarding it!</span>",
                ]
            );
        }
        if (choiceId === 3) {
            return new TalkActionResult(
                this,
                [
                    "<span class='talk'><span class='player'>You:</span> Can I please leave this place?</span>",
                    "<span class='talk'><span class='guard'>Guard:</span> NO! No one leaves this place while I'm on guard duty!</span>",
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
                    "<span class='talk'><span class='player'>You:</span> What's that behind you?</span>",
                    "<span class='talk'><span class='guard'>Guard:</span> Nice try, but you can't fool me that easily.</span>",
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
                    "<span class='talk'><span class='player'>You:</span> Is there anything I can do to pursuade you?</span>",
                    "<span class='talk'><span class='guard'>Guard:</span> No, but I'm rather thirsty.</span>",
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
                    "<span class='talk'><span class='player'>You:</span> Well, why dont you get something from the lounge?</span>",
                    "<span class='talk'><span class='player'>You:</span> And while you're away I can guard the door for you!</span>",
                    "<span class='talk'><span class='guard'>Guard:</span> Well that's very- WAIT A MINUTE! If I get coffee you probably are going to try to escape!</span>",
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

                    "<span class='talk'><span class='player'>You:</span> No, I'm not going to try to escape, I promise. Pinky swear.</span>",
                    "<span class='talk'><span class='guard'>Guard:</span> Well, even if I want to get coffee, I'm not allowed to leave my post.</span>",
                    "<span class='talk'><span class='guard'>Guard:</span> Hmm...</span>",
                    "<span class='talk'><span class='guard'>Guard:</span> Maybe we can arrange something.</span>",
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
                    "<span class='talk'><span class='player'>You:</span> Really? What is it?</span>",
                    "<span class='talk'><span class='guard'>Guard:</span> If you can get me some coffee, maybe I will let you leave.</span>",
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
                    "<span class='talk'><span class='player'>You:</span> Why do you want coffee?</span>",
                    "<span class='talk'><span class='guard'>Guard:</span> DON'T JUDGE ME!</span>",
                    "<span class='talk'><span class='guard'>Guard:</span> I just wants some coffee, because not only do I really like coffee, ",
                    "<span class='talk'><span class='guard'>Guard:</span> It also helps to keep me awake during the long hours!</span>",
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
                    "<span class='talk'><span class='player'>You:</span> Ok, I will be right back with your coffee.</span>",
                    "<span class='talk'><span class='guard'>Guard:</span> Don't forget, I want my coffee black—no sugar and no milk!</span>",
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
                    "<span class='talk'><span class='player'>You:</span> Here, I got you some coffee.</span>",
                    "<span class='talk'><span class='guard'>Guard:</span> Ahh! Took you long enough. Hand it over.</span>",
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
                    "<span class='talk'><span class='guard'>Guard:</span> Ahh! Delicious I really needed that.</span>",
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
                    "<span class='talk'><span class='player'>You:</span> So, can I leave now?</span>",
                    "<span class='talk'><span class='guard'>Guard:</span> Hmmm... I don't know.</span>",
                    "<span class='talk'><span class='guard'>Guard:</span> I'm not confinced yet.</span>",
                ],
                choices
            );
        }
        if (choiceId === 14) {
            const choices: TalkChoice[] = [
                new TalkChoice(10, "I'm leaving"),
                new TalkChoice(15, "What do you need?"),
            ];
            return new TalkActionResult(
                this,
                [
                    "<span class='talk'><span class='player'>You:</span> What?! But, you promised!</span>",
                    "<span class='talk'><span class='guard'>Guard:</span> I said I would think about it.</span>",
                    "<span class='talk'><span class='guard'>Guard:</span> And I need just a little bit more confincing, before I let you go.</span>",
                ],
                choices
            );
        }
        if (choiceId === 15) {
            const choices: TalkChoice[] = [
                new TalkChoice(10, "I'm leaving"),
                new TalkChoice(16, "Again?"),
            ];
            return new TalkActionResult(
                this,
                [
                    "<span class='talk'><span class='player'>You:</span> Fine, what do you need?</span>",
                    "<span class='talk'><span class='guard'>Guard:</span> Don't be so grumpy now</span>",
                    "<span class='talk'><span class='guard'>Guard:</span> I want you to get me another coffee.</span>",
                ],
                choices
            );
        }
        if (choiceId === 16) {
            const choices: TalkChoice[] = [
                new TalkChoice(10, "I'm leaving"),
                new TalkChoice(17, "Fine"),
            ];
            return new TalkActionResult(
                this,
                [
                    "<span class='talk'><span class='player'>You:</span> Again? Really another coffee?</span>",
                    "<span class='talk'><span class='guard'>Guard:</span> If you don't get me more coffee that's fine.</span>",
                    "<span class='talk'><span class='guard'>Guard:</span> You can rot down for the rest of your life if you want to.</span>",
                ],
                choices
            );
        }
        if (choiceId === 17) {
            const choices: TalkChoice[] = [
                new TalkChoice(18, "I'm leaving"),
            ];
            return new TalkActionResult(
                this,
                [
                    "<span class='talk'><span class='player'>You:</span> Fine. I'll do it.</span>",
                    "<span class='talk'><span class='guard'>Guard:</span> Good, now get me more coffee will you!</span>",
                ],
                choices
            );
        }
        if (choiceId === 18) {
            gameService.getPlayerSession().talkingToGuard = false;
            return new TextActionResult(
                [
                    "<span class='talk'><span class='player'>You:</span> Ok, I will be right back with your coffee.</span>",
                    "<span class='talk'><span class='guard'>Guard:</span> Don't forget, I want my coffee black—no sugar and no milk!</span>",
                    "The guard secretly snickers behind your back as you leave.",
                    "Maybe you need to do something else to leave.",
                    "Or just mindlessly give him more coffee, its your choice.",
                ]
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
                    "You gave the coffee to the guard",
                    "<span class='talk'><span class='guard'>Guard:</span> Ahh! Delicious I really needed that.</span>",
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
                    "<span class='talk'><span class='player'>You:</span> So, can I leave now?</span>",
                    "<span class='talk'><span class='guard'>Guard:</span> Nope, no one is allowed to leave.</span>",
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
                    "<span class='talk'><span class='player'>You:</span> What! But, you promised!</span>",
                    "<span class='talk'><span class='guard'>Guard:</span> I said I would think about it.</span>",
                    "<span class='talk'><span class='guard'>Guard:</span> And I decided it's a NO!</span>",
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
                    "<span class='talk'><span class='player'>You:</span> Fine. I'll get you another coffee.</span>",
                    "<span class='talk'><span class='guard'>Guard:</span> Who said I needed another coffee?</span>",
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
                    "<span class='talk'><span class='player'>You:</span> Wait, you don't need anymore coffee?</span>",
                    "<span class='talk'><span class='guard'>Guard:</span> Nope, I had enough.</span>",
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
                    "<span class='talk'><span class='player'>You:</span> So wait, how do I leave?</span>",
                    "<span class='talk'><span class='guard'>Guard:</span> You can't</span>",
                    "<span class='talk'><span class='player'>You:</span> ...</span>",
                    "<span class='talk'><span class='guard'>Guard:</span> AHHAHAHHAHAHAHHAHAHAHAAHAHAHAHAHA!!!</span>",
                ],
                choices
            );
        }
        if (choiceId === 25) {
            const room: Room = new GameOverRoom();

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
                    "<span class='talk'><span class='player'>You:</span> Here, I got some coffee made specifically for you.</span>",
                    "<span class='talk'><span class='guard'>Guard:</span> Ahh! Took you long enough. Hand it over.</span>",
                ],
                choices
            );
        }
        if (choiceId === 27) {
            const choices: TalkChoice[] = [
                new TalkChoice(28, "What do you mean?"),
            ];
            gameService.getPlayerSession().ownsMixedCoffee = false;
            return new TalkActionResult(
                this,
                [
                    "You gave the 'special' coffee to the guard.",
                    "The guard drank the whole cup",
                    "<span class='talk'><span class='guard'>Guard:</span> Ahh! Delicious I really needed that.</span>",
                    "<span class='talk'><span class='guard'>Guard:</span> .....</span>",
                    "<span class='talk'><span class='guard'>Guard:</span> Wait, a second.</span>",
                    "<span class='talk'><span class='guard'>Guard:</span> .....</span>",
                    "<span class='talk'><span class='guard'>Guard:</span> Something's off about this coffee.</span>",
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
                    "<span class='talk'><span class='player'>You:</span> What do you mean?</span>",
                    "<span class='talk'><span class='guard'>Guard:</span> .....</span>",
                    "<span class='talk'><span class='guard'>Guard:</span> Do I taste...</span>",
                    "<span class='talk'><span class='guard'>Guard:</span> MILK!!!</span>",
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
                    "<span class='talk'><span class='player'>You:</span> Uh-oh</span>",
                    "<span class='talk'><span class='guard'>Guard:</span> I SAID NO SUGAR AND NO MILK!!!</span>",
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
                    "<span class='talk'><span class='player'>You:</span> Wait, I can explain!</span>",
                    "<span class='talk'><span class='guard'>Guard:</span> I'M GOING TO KEEP YOU HERE FOR A LOOOOOONG TIME!</span>",
                    "<span class='talk'><span class='guard'>Guard:</span> YOU WILL REGRET EVERY WAKING MOMENT FOR EVER MESSING WITH ME!</span>",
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
        if (choiceId === 32) {
            const choices: TalkChoice[] = [
                new TalkChoice(18, "I'm leaving"),
                new TalkChoice(34, "Give coffee"),
            ];
            return new TalkActionResult(
                this,
                [
                    "<span class='talk'><span class='player'>You:</span> Here, got some coffee for you</span>",
                    "<span class='talk'><span class='guard'>Guard:</span> Ahh! Took you long enough. Hand it over.</span>",
                ],
                choices
            );
        }
        if (choiceId === 33) {
            const choices: TalkChoice[] = [
                new TalkChoice(18, "I'm leaving"),
                new TalkChoice(35, "Give coffee"),
            ];
            return new TalkActionResult(
                this,
                [
                    "<span class='talk'><span class='player'>You:</span> Here, got some coffee for you</span>",
                    "<span class='talk'><span class='guard'>Guard:</span> Ahh! Took you long enough. Hand it over.</span>",
                ],
                choices
            );
        }
        if (choiceId === 34) {
            const choices: TalkChoice[] = [
                new TalkChoice(36, "What do you mean?"),
            ];
            return new TalkActionResult(
                this,
                [
                    "You gave the coffee to the guard.",
                    "The guard drank the whole cup",
                    "<span class='talk'><span class='guard'>Guard:</span> Ahh! Delicious I really needed that.</span>",
                    "<span class='talk'><span class='guard'>Guard:</span> .....</span>",
                    "<span class='talk'><span class='guard'>Guard:</span> Wait, a second.</span>",
                    "<span class='talk'><span class='guard'>Guard:</span> .....</span>",
                    "<span class='talk'><span class='guard'>Guard:</span> Something's off about this coffee.</span>",
                ],
                choices
            );
        }
        if (choiceId === 35) {
            const choices: TalkChoice[] = [
                new TalkChoice(37, "What do you mean?"),
            ];
            return new TalkActionResult(
                this,
                [
                    "You gave the coffee to the guard and he drank the whole cup.",
                    "<span class='talk'><span class='guard'>Guard:</span> Ahh! Delicious I really needed that.</span>",
                    "<span class='talk'><span class='guard'>Guard:</span> .....</span>",
                    "<span class='talk'><span class='guard'>Guard:</span> Wait, a second.</span>",
                    "<span class='talk'><span class='guard'>Guard:</span> .....</span>",
                    "<span class='talk'><span class='guard'>Guard:</span> Something's off about this coffee.</span>",
                ],
                choices
            );
        }
        if (choiceId === 36) {
            const choices: TalkChoice[] = [
                new TalkChoice(38, "Uh-Oh"),
            ];
            return new TalkActionResult(
                this,
                [
                    "<span class='talk'><span class='player'>You:</span> What do you mean?</span>",
                    "<span class='talk'><span class='guard'>Guard:</span> .....</span>",
                    "<span class='talk'><span class='guard'>Guard:</span> Do I taste...</span>",
                    "<span class='talk'><span class='guard'>Guard:</span> SUGAR!!!</span>",
                ],
                choices
            );
        }
        if (choiceId === 37) {
            const choices: TalkChoice[] = [
                new TalkChoice(38, "Uh-Oh"),
            ];
            return new TalkActionResult(
                this,
                [
                    "<span class='talk'><span class='player'>You:</span> What do you mean?</span>",
                    "<span class='talk'><span class='guard'>Guard:</span> .....</span>",
                    "<span class='talk'><span class='guard'>Guard:</span> Do I taste...</span>",
                    "<span class='talk'><span class='guard'>Guard:</span> MILK!!!</span>",
                ],
                choices
            );
        }
        if (choiceId === 38) {
            const choices: TalkChoice[] = [
                new TalkChoice(39, "Wait, I can explain!"),
            ];
            return new TalkActionResult(
                this,
                [
                    "<span class='talk'><span class='player'>You:</span> Uh-oh</span>",
                    "<span class='talk'><span class='guard'>Guard:</span> I SAID NO SUGAR AND NO MILK!!!</span>",
                ],
                choices
            );
        }
        if (choiceId === 39) {
            const choices: TalkChoice[] = [
                new TalkChoice(40, "NOOOO!"),
            ];
            return new TalkActionResult(
                this,
                [
                    "<span class='talk'><span class='player'>You:</span> Wait, I can explain!</span>",
                    "<span class='talk'><span class='guard'>Guard:</span> I'M GOING TO KEEP YOU HERE FOR A LOOOOOONG TIME!</span>",
                    "<span class='talk'><span class='guard'>Guard:</span> YOU WILL REGRET EVERY WAKING MOMENT FOR EVER MESSING WITH ME!</span>",
                ],
                choices
            );
        }
        if (choiceId === 40) {
            const room: Room = new GameOverRoom();

            gameService.getPlayerSession().currentRoom = room.alias;

            return room.examine();
        }
        else if (gameService.getPlayerSession().knowsAboutCoffee) {
            gameService.getPlayerSession().talkingToGuard = true;
            const choices: TalkChoice[] = [
                new TalkChoice(10, "I'm leaving"),
            ];
            if (gameService.getPlayerSession().ownsCoffee) {
                choices.push(new TalkChoice(11, "Here is some coffee."));
            }
            if (gameService.getPlayerSession().ownsCoffeeWithSugar) {
                choices.push(new TalkChoice(32, "Here is some coffee."));
            }
            if (gameService.getPlayerSession().ownsCoffeeWithMilk) {
                choices.push(new TalkChoice(33, "Here is some coffee."));
            }
            if (gameService.getPlayerSession().ownsMixedCoffee) {
                choices.push(new TalkChoice(26, "Got some coffee."));
            }
            return new TalkActionResult(
                this,
                [
                    "<span class='talk'><span class='player'>You:</span> Hello. I'm back</span>",
                    "<span class='talk'><span class='guard'>Guard:</span> Did you get my coffee?</span>",
                ],
                choices
            );
        }
        return new TalkActionResult(
            this,
            [
                "You tried talking to the guard",
                "<span class='talk'><span class='player'>You:</span> Hello.</span>",
                "<span class='talk'><span class='guard'>Guard:</span> Stop right there you criminal scum!</span>",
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
