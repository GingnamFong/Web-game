import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { Examine } from "../../game-base/actions/ExamineAction";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { Character } from "../../game-base/gameObjects/Character";
import { TalkActionResult } from "../../game-base/actionResults/TalkActionResult";
import { TalkChoice } from "../../game-base/actions/TalkAction";
import { gameService } from "../../global";

export class ScientistCharacter extends Character implements Examine {
    public static readonly Alias: string = "scientist";

    public constructor() {
        super(ScientistCharacter.Alias);
    }

    public name(): SyncOrAsync<string> {
        return "Scientist";
    }

    public talk(choiceId?: number): ActionResult | undefined {
        gameService.getPlayerSession().talkingToScientist = true;
        if (choiceId === 1) {
            return new TalkActionResult(
                this,
                [
                    "<span class='text'><span class='player'>You</span>: Who are you?</span>",
                    "<span class='text'><span class='scientist'>Scientist</span>: I'm a scientist! If you need anything just ask me.</span>",
                ],
                [
                    new TalkChoice(3, "Can you help me escape?"),
                    new TalkChoice(4, "Can you help me escape?"),
                    new TalkChoice(5, "I'm leaving"),
                ]
            );
        }
        else if (choiceId === 2 || choiceId === 5 || choiceId === 7 || choiceId === 9 || choiceId === 11 || choiceId === 13 || choiceId === 17) {
            gameService.getPlayerSession().talkingToScientist = false;
            return new TextActionResult(
                [
                    "<span class='text'><span class='player'>You</span>: Ok. I'm leaving now</span>",
                    "<span class='text'><span class='scientist'>Scientist</span>: Bye!</span>",
                ]
            );
        }
        else if (choiceId === 3) {
            gameService.getPlayerSession().talkingToScientist = false;
            return new TalkActionResult(
                this,
                [
                    "<span class='text'><span class='player'>You</span>: Where am I? What is this place?</span>",
                    "<span class='text'><span class='scientist'>Scientist</span>: You are in a laboratory. This is the research room where I do all of my experiments</span>",
                ],
                [
                    new TalkChoice(6, "Can you help me escape?"),
                    new TalkChoice(7, "I'm leaving"),
                ]
            );
        }
        else if (choiceId === 4 || choiceId === 6) {
            gameService.getPlayerSession().talkingToScientist = false;
            return new TalkActionResult(
                this,
                [
                    "<span class='text'><span class='player'>You</span>: I need to get the out of here, can you help me escape?</span>",
                    "<span class='text'><span class='scientist'>Scientist</span>: Well, that's tricky because there's a guard protecting the exit, and the door is locked with a key that only the guard has.</span>",
                ],
                [
                    new TalkChoice(8, "Is there any way you could help me?"),
                    new TalkChoice(9, "I'm leaving"),
                ]
            );
        }
        else if (choiceId === 8) {
            gameService.getPlayerSession().talkingToScientist = false;
            return new TalkActionResult(
                this,
                [
                    "<span class='text'><span class='player'>You</span>: I really need to get out of here. Is there really no way you could help me?</span>",
                    "<span class='text'><span class='scientist'>Scientist</span>: Hmm... perhaps there is one thing i can do.</span>",
                ],
                [
                    new TalkChoice(10, "And that's?"),
                    new TalkChoice(11, "I'm leaving"),
                ]
            );
        }
        else if (choiceId === 10) {
            gameService.getPlayerSession().talkingToScientist = false;
            return new TalkActionResult(
                this,
                [
                    "<span class='text'><span class='player'>You</span>: And that's?</span>",
                    "<span class='text'><span class='scientist'>Scientist</span>: I currently busy making a sleep potion. If you help me find the ingredients, maybe i can give you a sample.</span>",
                ],
                [
                    new TalkChoice(12, "What do you need?"),
                    new TalkChoice(13, "I'm leaving"),
                ]
            );
        }
        else if (choiceId === 12) {
            gameService.getPlayerSession().talkingToScientist = false;
            return new TalkActionResult(
                this,
                [
                    "<span class='text'><span class='player'>You</span>: What do you need for the potion?</span>",
                    "<span class='text'><span class='scientist'>Scientist</span>: I pretty far with the potion already, I just need <span class='hightlight'>three</span> more ingredients for the potion. I know there somewhere in the lab I just don't know where.</span>",
                ],
                [
                    new TalkChoice(14, "Where can I find the first ingredient?"),
                    new TalkChoice(15, "Where can I find the second ingredient?"),
                    new TalkChoice(16, "Where can I find the third ingredient?"),
                    new TalkChoice(17, "I'm leaving"),
                ]
            );
        }
        else if (choiceId === 14) {
            gameService.getPlayerSession().talkingToScientist = false;
            return new TalkActionResult(
                this,
                [
                    "<span class='text'><span class='player'>You</span>: What do you need for the potion?</span>",
                    "<span class='text'><span class='scientist'>Scientist</span>: I pretty far with the potion already, I just need three more ingredients for the potion. I know there somewhere in the lab I just don't know where.</span>",
                ],
                [
                    new TalkChoice(14, "Where can I find the first ingredient?"),
                    new TalkChoice(15, "Where can I find the second ingredient?"),
                    new TalkChoice(16, "Where can I find the third ingredient?"),
                    new TalkChoice(17, "I'm leaving"),
                ]
            );
        }
        else if (choiceId === 15) {
            gameService.getPlayerSession().talkingToScientist = false;
            return new TalkActionResult(
                this,
                [
                    "<span class='text'><span class='player'>You</span>: What do you need for the potion?</span>",
                    "<span class='text'><span class='scientist'>Scientist</span>: I pretty far with the potion already, I just need three more ingredients for the potion. I know there somewhere in the lab I just don't know where.</span>",
                ],
                [
                    new TalkChoice(14, "Where can I find the first ingredient?"),
                    new TalkChoice(15, "Where can I find the second ingredient?"),
                    new TalkChoice(16, "Where can I find the third ingredient?"),
                    new TalkChoice(17, "I'm leaving"),
                ]
            );
        }
        else if (choiceId === 16) {
            gameService.getPlayerSession().talkingToScientist = false;
            return new TalkActionResult(
                this,
                [
                    "<span class='text'><span class='player'>You</span>: What do you need for the potion?</span>",
                    "<span class='text'><span class='scientist'>Scientist</span>: I pretty far with the potion already, I just need three more ingredients for the potion. I know there somewhere in the lab I just don't know where.</span>",
                ],
                [
                    new TalkChoice(14, "Where can I find the first ingredient?"),
                    new TalkChoice(15, "Where can I find the second ingredient?"),
                    new TalkChoice(16, "Where can I find the third ingredient?"),
                    new TalkChoice(17, "I'm leaving"),
                ]
            );
        }
        return new TalkActionResult(
            this,
            [
                "You tried talking to the scientist",
                "<span class='text'><span class='player'>You</span>: Hello.</span>",
                "<span class='text'><span class='scientist'>Scientist</span>: Hi.</span>",
            ],
            [
                new TalkChoice(1, "Who are you?"),
                new TalkChoice(2, "I'm leaving"),
            ]
        );
    }

    public images(): string[] {
        return ["ResearchRoomTalk"];
    }

    public examine(): ActionResult | undefined {
        return new TextActionResult([
            "You examined the other person in the room.",
            "He is wearing a labcoat, so you assume he is a scientist.",
        ]);
    }
}
