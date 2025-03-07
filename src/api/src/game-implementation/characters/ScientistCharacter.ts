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
                    "You: Who are you?",
                    "Scientist: I'm a scientist! If you need anything just ask me.",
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
                    "You: Ok. I'm leaving now",
                    "Scientist: Bye!",
                ]
            );
        }
        else if (choiceId === 3) {
            gameService.getPlayerSession().talkingToScientist = false;
            return new TalkActionResult(
                this,
                [
                    "You: Where am I? What is this place?",
                    "Scientist: You are in a laboratory. This is the research room where I do all of my experiments",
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
                    "You: I need to get the out of here, can you help me escape?",
                    "Scientist: Well, that's tricky because there's a guard protecting the exit, and the door is locked with a key that only the guard has.",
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
                    "You: I really need to get out of here. Is there really no way you could help me?",
                    "Scientist: Hmm... perhaps there is one thing i can do.",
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
                    "You: And that's?",
                    "Scientist: I currently busy making a sleep potion. If you help me find the ingredients, maybe i can give you a sample.",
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
                    "You: What do you need for the potion?",
                    "Scientist: I pretty far with the potion already, I just need three more ingredients for the potion. I know there somewhere in the lab I just don't know where.",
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
                    "You: What do you need for the potion?",
                    "Scientist: I pretty far with the potion already, I just need three more ingredients for the potion. I know there somewhere in the lab I just don't know where.",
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
                    "You: What do you need for the potion?",
                    "Scientist: I pretty far with the potion already, I just need three more ingredients for the potion. I know there somewhere in the lab I just don't know where.",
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
                    "You: What do you need for the potion?",
                    "Scientist: I pretty far with the potion already, I just need three more ingredients for the potion. I know there somewhere in the lab I just don't know where.",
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
                "You: Hello.",
                "Scientist: Hi.",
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
