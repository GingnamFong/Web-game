import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { TalkActionResult } from "../../game-base/actionResults/TalkActionResult";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { Examine } from "../../game-base/actions/ExamineAction";
import { TalkChoice } from "../../game-base/actions/TalkAction";
import { Character } from "../../game-base/gameObjects/Character";
import { gameService } from "../../global";

export class PrisonerCharacter extends Character implements Examine {
    public static readonly Alias: string = "prisoner";

    public constructor() {
        super(PrisonerCharacter.Alias);
    }

    public name(): SyncOrAsync<string> {
        return "prisoner";
    }

    public talk(choiceId?: number): ActionResult | undefined {
        if (choiceId === 1) {
            return new TalkActionResult(
                this,
                [
                    "<span class='talk'><span class='player'>You:</span> Who are you?</span>",
                    "<span class='talk'><span class='prisoner'>Prisoner:</span> I can't remember anymore. I've been down here so long I must have forgotten.</span>",
                ],
                [
                    new TalkChoice(1, "Who are you?"),
                    new TalkChoice(2, "What are you doing?"),
                    new TalkChoice(3, "Can I help you?"),
                    new TalkChoice(4, "I'm leaving"),
                ]
            );
        }
        if (choiceId === 2) {
            return new TalkActionResult(
                this,
                [
                    "<span class='talk'><span class='player'>You:</span> What at are you doing down here?</span>",
                    "<span class='talk'><span class='prisoner'>Prisoner:</span> I somehow got stuck in this place. I only remember that guard putting me in here.</span>",
                ],
                [
                    new TalkChoice(1, "Who are you?"),
                    new TalkChoice(2, "What are you doing?"),
                    new TalkChoice(3, "Can I help you?"),
                    new TalkChoice(4, "I'm leaving"),
                ]
            );
        }
        if (choiceId === 3) {
            return new TalkActionResult(
                this,
                [
                    "<span class='talk'><span class='player'>You:</span> Is there anyway I can help you? Perhaps help you escape?</span>",
                    "<span class='talk'><span class='prisoner'>Prisoner:</span> Nahhh... The key for my cell is with the guard, so it's no use.</span>",
                    "<span class='talk'><span class='prisoner'>Prisoner:</span> But you could help me with this one thing.</span>",
                ],
                [
                    new TalkChoice(5, "And that's"),
                ]
            );
        }
        if (choiceId === 4) {
            gameService.getPlayerSession().talkingToPrisoner = false;
            return new TextActionResult(
                [
                    "<span class='talk'><span class='player'>You:</span> I'm leaving.</span>",
                    "<span class='talk'><span class='prisoner'>Prisoner:</span> Please! Don't leave me here!</span>",
                ]
            );
        }
        if (choiceId === 5) {
            return new TalkActionResult(
                this,
                [
                    "<span class='talk'><span class='player'>You:</span> And that's?</span>",
                    "<span class='talk'><span class='prisoner'>Prisoner:</span> I really need something to eat. I'm starving</span>",
                    "<span class='talk'><span class='prisoner'>Prisoner:</span> I know they keep some honey in lounge, perhaps you could give some to me.</span>",
                ],
                [
                    new TalkChoice(6, "Sure, no problem"),
                ]
            );
        }
        if (choiceId === 6) {
            gameService.getPlayerSession().talkingToPrisoner = false;
            gameService.getPlayerSession().talkedWithPrisoner = true;
            return new TextActionResult(
                [
                    "<span class='talk'><span class='player'>You:</span> Sure, no problem. I will get it right away.</span>",
                    "<span class='talk'><span class='prisoner'>Prisoner:</span> Oh-ho-ho! Thank you so much!</span>",
                ]
            );
        }
        if (choiceId === 7) {
            return new TalkActionResult(
                this,
                [
                    "<span class='talk'><span class='player'>You:</span> Here you go, some honey.</span>",
                    "<span class='talk'><span class='prisoner'>Prisoner:</span> Oh-ho-ho! Thank you so much!</span>",
                    "<span class='talk'><span class='prisoner'>Prisoner:</span> I really appreciate what you have done for me.</span>",
                    "<span class='talk'><span class='prisoner'>Prisoner:</span> To show you my appreciation, I have something for you.</span>",
                ],
                [
                    new TalkChoice(8, "Oh?"),
                ]
            );
        }
        if (choiceId === 8) {
            gameService.getPlayerSession().ownsIngredient3 = true;
            gameService.getPlayerSession().helpedPrisoner = true;
            return new TalkActionResult(
                this,
                [
                    "The prisoner gave you Doxylamine hydrogen succinate",
                    "<span class='talk'><span class='prisoner'>Prisoner:</span> I snatched this from that scientist while I was being dragged into this cell.</span>",
                    "<span class='talk'><span class='prisoner'>Prisoner:</span> Maybe you can find some use for it.</span>",
                ],
                [
                    new TalkChoice(9, "Thanks!"),
                ]
            );
        }
        if (choiceId === 9) {
            gameService.getPlayerSession().talkingToPrisoner = false;
            return new TextActionResult(
                [
                    "<span class='talk'><span class='player'>You:</span> Thanks, I know exactly what to use this for.</span>",
                ]
            );
        }
        if (choiceId === 10) {
            gameService.getPlayerSession().talkingToPrisoner = false;
            return new TextActionResult(
                [
                    "You used the key to open the cell door.",
                    "<span class='talk'><span class='player'>You:</span> I defeated the guard and got his key.</span>",
                    "<span class='talk'><span class='player'>You:</span> You can finally leave now.</span>",
                    "<span class='talk'><span class='prisoner'>Prisoner:</span> *Weeps* Thank you so much!!!</span>",
                    "<span class='talk'><span class='prisoner'>Prisoner:</span> You don't know what this means to me!!!</span>",
                    "The prisoner ran all the way to the exit with tears of joy.",
                ]
            );
        }
        if (gameService.getPlayerSession().helpedPrisoner) {
            gameService.getPlayerSession().talkingToPrisoner = true;
            const choices: TalkChoice[] = [
                new TalkChoice(4, "I'm leaving"),
            ];
            if (gameService.getPlayerSession().ownsKey) {
                choices.push(new TalkChoice(10, "Use Key"));
            }
            return new TalkActionResult(
                this,
                [
                    "<span class='talk'><span class='player'>You:</span> I'm back.</span>",
                    "<span class='talk'><span class='prisoner'>Prisoner:</span> Oh. You've come back, why?</span>",
                ],
                choices
            );
        }
        if (gameService.getPlayerSession().talkedWithPrisoner) {
            gameService.getPlayerSession().talkingToPrisoner = true;
            const choices: TalkChoice[] = [
                new TalkChoice(4, "I'm leaving"),
            ];
            if (gameService.getPlayerSession().ownsFalseIngredient1) {
                choices.push(new TalkChoice(7, "Here is your honey"));
            }
            return new TalkActionResult(
                this,
                [
                    "<span class='talk'><span class='player'>You:</span> I'm back.</span>",
                    "<span class='talk'><span class='prisoner'>Prisoner:</span> Please, tell me you've got the honey.</span>",
                ],
                choices
            );
        }
        else {
            gameService.getPlayerSession().talkingToPrisoner = true;
            return new TalkActionResult(
                this,
                [
                    "You tried talking to the prisoner",
                    "<span class='talk'><span class='player'>You:</span> Hello.</span>",
                    "<span class='talk'><span class='prisoner'>Prisoner:</span> Uuuhhh... Finally someone I can talk to.</span>",
                ],
                [
                    new TalkChoice(1, "Who are you?"),
                    new TalkChoice(2, "What are you doing?"),
                    new TalkChoice(3, "Can I help you?"),
                    new TalkChoice(4, "I'm leaving"),
                ]
            );
        }
    }

    public images(): string[] {
        return ["SecretDungeonTalk"];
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
