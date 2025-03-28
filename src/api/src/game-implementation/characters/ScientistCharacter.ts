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
                    new TalkChoice(3, "What is this place?"),
                    new TalkChoice(4, "Can you help me escape?"),
                    new TalkChoice(2, "I'm leaving"),
                ]
            );
        }
        else if (choiceId === 2) {
            gameService.getPlayerSession().talkingToScientist = false;
            return new TextActionResult(
                [
                    "You: Ok. I'm leaving now",
                    "Scientist: Bye!",
                ]
            );
        }
        else if (choiceId === 3) {
            return new TalkActionResult(
                this,
                [
                    "You: Where am I? What is this place?",
                    "Scientist: You are in a laboratory. This is the research room where I do", "all of my experiments",
                ],
                [
                    new TalkChoice(4, "Can you help me escape?"),
                    new TalkChoice(2, "I'm leaving"),
                ]
            );
        }
        else if (choiceId === 4) {
            return new TalkActionResult(
                this,
                [
                    "You: I need to get the out of here, can you help me escape?",
                    "Scientist: Well, that's tricky because there's a guard protecting the exit,", "and the door is locked with a key that only the guard has.",
                ],
                [
                    new TalkChoice(5, "Is there any way you could help me?"),
                    new TalkChoice(2, "I'm leaving"),
                ]
            );
        }
        else if (choiceId === 5) {
            return new TalkActionResult(
                this,
                [
                    "You: I really need to get out of here.",
                    "You: Is there really no way you could help me?",
                    "Scientist: Hmm... perhaps there is one thing i can do.",
                ],
                [
                    new TalkChoice(6, "And that's?"),
                    new TalkChoice(2, "I'm leaving"),
                ]
            );
        }
        else if (choiceId === 6) {
            return new TalkActionResult(
                this,
                [
                    "You: And that's?",
                    "Scientist: I currently busy making a sleep potion.",
                    "Scientist: If you help me find the ingredients, maybe i can give you a sample.",
                ],
                [
                    new TalkChoice(7, "What do you need?"),
                    new TalkChoice(2, "I'm leaving"),
                ]
            );
        }
        else if (choiceId === 7) {
            gameService.getPlayerSession().knowsAboutIngredients = true;
            return new TalkActionResult(
                this,
                [
                    "You: What do you need for the potion?",
                    "Scientist: I pretty far with the potion already, I just need", "three more ingredients for the potion.",
                    "Scientist: I know there somewhere in the lab I just don't exactly know where.",
                ],
                [
                    new TalkChoice(11, "I'm leaving"),
                    new TalkChoice(16, "Thank You!"),
                    new TalkChoice(8, "What is the first ingredient?"),
                    new TalkChoice(9, "What is the second ingredient?"),
                    new TalkChoice(10, "What is the third ingredient?"),
                ]
            );
        }
        else if (choiceId === 8) {
            const choices: TalkChoice[] = [
                new TalkChoice(11, "I'm leaving"),
                new TalkChoice(16, "Thank You!"),
            ];

            if (!gameService.getPlayerSession().givenIngredient1) {
                choices.push(new TalkChoice(8, "What is the first ingredient?"));
            }
            if (!gameService.getPlayerSession().givenIngredient2) {
                choices.push(new TalkChoice(9, "What is the second ingredient?"));
            }
            if (!gameService.getPlayerSession().givenIngredient3) {
                choices.push(new TalkChoice(10, "What is the third ingredient?"));
            }

            if (gameService.getPlayerSession().ownsIngredient1) {
                choices.push(new TalkChoice(12, "I have the first ingredient."));
            }

            if (gameService.getPlayerSession().ownsIngredient2) {
                choices.push(new TalkChoice(13, "I have the second ingredient."));
            }

            if (gameService.getPlayerSession().ownsFalseIngredient) {
                choices.push(new TalkChoice(15, "I think I have the second ingredient."));
            }

            if (gameService.getPlayerSession().ownsIngredient3) {
                choices.push(new TalkChoice(14, "I have the third ingredient."));
            }

            return new TalkActionResult(
                this,
                [
                    "You: What is the first ingredient?",
                    "Scientist: I need some sort of plant, so I can grind it into a powder", "for the potion.",
                ],
                choices
            );
        }
        else if (choiceId === 9) {
            const choices: TalkChoice[] = [
                new TalkChoice(11, "I'm leaving"),
                new TalkChoice(16, "Thank You!"),
            ];

            if (!gameService.getPlayerSession().givenIngredient1) {
                choices.push(new TalkChoice(8, "What is the first ingredient?"));
            }
            if (!gameService.getPlayerSession().givenIngredient2) {
                choices.push(new TalkChoice(9, "What is the second ingredient?"));
            }
            if (!gameService.getPlayerSession().givenIngredient3) {
                choices.push(new TalkChoice(10, "What is the third ingredient?"));
            }

            if (gameService.getPlayerSession().ownsIngredient1) {
                choices.push(new TalkChoice(12, "I have the first ingredient."));
            }

            if (gameService.getPlayerSession().ownsIngredient2) {
                choices.push(new TalkChoice(13, "I have the second ingredient."));
            }

            if (gameService.getPlayerSession().ownsFalseIngredient) {
                choices.push(new TalkChoice(15, "I think I have the second ingredient."));
            }

            if (gameService.getPlayerSession().ownsIngredient3) {
                choices.push(new TalkChoice(14, "I have the third ingredient."));
            }

            return new TalkActionResult(
                this,
                [
                    "You: What is the second ingredient?",
                    "Scientist: I need some thick fluid that can help raise the pH value of the", "potion and calm the acids from becoming a very unstable potion",
                ],
                choices
            );
        }
        else if (choiceId === 10) {
            const choices: TalkChoice[] = [
                new TalkChoice(11, "I'm leaving"),
                new TalkChoice(16, "Thank You!"),
            ];

            if (!gameService.getPlayerSession().givenIngredient1) {
                choices.push(new TalkChoice(8, "What is the first ingredient?"));
            }
            if (!gameService.getPlayerSession().givenIngredient2) {
                choices.push(new TalkChoice(9, "What is the second ingredient?"));
            }
            if (!gameService.getPlayerSession().givenIngredient3) {
                choices.push(new TalkChoice(10, "What is the third ingredient?"));
            }

            if (gameService.getPlayerSession().ownsIngredient1) {
                choices.push(new TalkChoice(12, "I have the first ingredient."));
            }

            if (gameService.getPlayerSession().ownsIngredient2) {
                choices.push(new TalkChoice(13, "I have the second ingredient."));
            }

            if (gameService.getPlayerSession().ownsFalseIngredient) {
                choices.push(new TalkChoice(15, "I think I have the second ingredient."));
            }

            if (gameService.getPlayerSession().ownsIngredient3) {
                choices.push(new TalkChoice(14, "I have the third ingredient."));
            }

            return new TalkActionResult(
                this,
                [
                    "You: What is the third ingredient?",
                    "Scientist: I need a chemical that can block specific brain receptors to", "ensure the potion is effective.",
                ],
                choices
            );
        }
        else if (choiceId === 11) {
            gameService.getPlayerSession().talkingToScientist = false;
            return new TextActionResult(
                [
                    "You: Ok, Thank You! I will be right back with those ingredients.",
                    "Scientist: Okay, You're welcome! see you soon.",
                ]
            );
        }
        else if (choiceId === 12 && gameService.getPlayerSession().totalGivenIngredients === 0) {
            const choices: TalkChoice[] = [
                new TalkChoice(11, "I'm leaving"),
                new TalkChoice(16, "Thank You!"),
            ];
            gameService.getPlayerSession().ownsIngredient1 = false;
            gameService.getPlayerSession().givenIngredient1 = true;
            gameService.getPlayerSession().totalGivenIngredients++;
            if (!gameService.getPlayerSession().givenIngredient1) {
                choices.push(new TalkChoice(8, "What is the first ingredient?"));
            }
            if (!gameService.getPlayerSession().givenIngredient2) {
                choices.push(new TalkChoice(9, "What is the second ingredient?"));
            }
            if (!gameService.getPlayerSession().givenIngredient3) {
                choices.push(new TalkChoice(10, "What is the third ingredient?"));
            }

            if (gameService.getPlayerSession().ownsIngredient2) {
                choices.push(new TalkChoice(13, "I have the second ingredient."));
            }

            if (gameService.getPlayerSession().ownsFalseIngredient) {
                choices.push(new TalkChoice(15, "I think I have the second ingredient."));
            }

            if (gameService.getPlayerSession().ownsIngredient3) {
                choices.push(new TalkChoice(14, "I have the third ingredient."));
            }

            return new TalkActionResult(
                this,
                [
                    "You: Here, i found some lavender",
                    "Scientist: Great, I can use this for my potion! Only two more!",
                ],
                choices
            );
        }
        else if (choiceId === 12 && gameService.getPlayerSession().totalGivenIngredients === 1) {
            const choices: TalkChoice[] = [
                new TalkChoice(11, "I'm leaving"),
                new TalkChoice(16, "Thank You!"),
            ];
            gameService.getPlayerSession().ownsIngredient1 = false;
            gameService.getPlayerSession().givenIngredient1 = true;
            gameService.getPlayerSession().totalGivenIngredients++;
            if (!gameService.getPlayerSession().givenIngredient1) {
                choices.push(new TalkChoice(8, "What is the first ingredient?"));
            }
            if (!gameService.getPlayerSession().givenIngredient2) {
                choices.push(new TalkChoice(9, "What is the second ingredient?"));
            }
            if (!gameService.getPlayerSession().givenIngredient3) {
                choices.push(new TalkChoice(10, "What is the third ingredient?"));
            }

            if (gameService.getPlayerSession().ownsIngredient2) {
                choices.push(new TalkChoice(13, "I have the second ingredient."));
            }

            if (gameService.getPlayerSession().ownsFalseIngredient) {
                choices.push(new TalkChoice(15, "I think I have the second ingredient."));
            }

            if (gameService.getPlayerSession().ownsIngredient3) {
                choices.push(new TalkChoice(14, "I have the third ingredient."));
            }

            return new TalkActionResult(
                this,
                [
                    "You: Here, i found some lavender",
                    "Scientist: Great, I can use this for my potion! Only one more!",
                ],
                choices
            );
        }
        else if (choiceId === 12 && gameService.getPlayerSession().totalGivenIngredients === 2) {
            const choices: TalkChoice[] = [
                new TalkChoice(11, "I'm leaving"),
                new TalkChoice(16, "Thank You!"),
            ];
            gameService.getPlayerSession().ownsIngredient1 = false;
            gameService.getPlayerSession().givenIngredient1 = true;
            gameService.getPlayerSession().totalGivenIngredients++;
            if (!gameService.getPlayerSession().givenIngredient1) {
                choices.push(new TalkChoice(8, "What is the first ingredient?"));
            }
            if (!gameService.getPlayerSession().givenIngredient2) {
                choices.push(new TalkChoice(9, "What is the second ingredient?"));
            }
            if (!gameService.getPlayerSession().givenIngredient3) {
                choices.push(new TalkChoice(10, "What is the third ingredient?"));
            }

            if (gameService.getPlayerSession().ownsIngredient2) {
                choices.push(new TalkChoice(13, "I have the second ingredient."));
            }

            if (gameService.getPlayerSession().ownsFalseIngredient) {
                choices.push(new TalkChoice(15, "I think I have the second ingredient."));
            }

            if (gameService.getPlayerSession().ownsIngredient3) {
                choices.push(new TalkChoice(14, "I have the third ingredient."));
            }

            return new TalkActionResult(
                this,
                [
                    "You: Here, i found some lavender",
                    "Scientist: Great, I've got every ingredient now and I can finally make the potion!",
                ],
                choices
            );
        }
        else if (choiceId === 13 && gameService.getPlayerSession().totalGivenIngredients === 0) {
            const choices: TalkChoice[] = [
                new TalkChoice(11, "I'm leaving"),
                new TalkChoice(16, "Thank You!"),
            ];
            gameService.getPlayerSession().ownsIngredient2 = false;
            gameService.getPlayerSession().givenIngredient2 = true;
            gameService.getPlayerSession().totalGivenIngredients++;
            if (!gameService.getPlayerSession().givenIngredient1) {
                choices.push(new TalkChoice(8, "What is the first ingredient?"));
            }
            if (!gameService.getPlayerSession().givenIngredient2) {
                choices.push(new TalkChoice(9, "What is the second ingredient?"));
            }
            if (!gameService.getPlayerSession().givenIngredient3) {
                choices.push(new TalkChoice(10, "What is the third ingredient?"));
            }

            if (gameService.getPlayerSession().ownsIngredient1) {
                choices.push(new TalkChoice(12, "I have the first ingredient."));
            }

            if (gameService.getPlayerSession().ownsIngredient3) {
                choices.push(new TalkChoice(14, "I have the third ingredient."));
            }

            return new TalkActionResult(
                this,
                [
                    "You: Here, i found some milk",
                    "Scientist: Great, I can use this for my potion! Only two more!",
                ],
                choices
            );
        }
        else if (choiceId === 13 && gameService.getPlayerSession().totalGivenIngredients === 1) {
            const choices: TalkChoice[] = [
                new TalkChoice(11, "I'm leaving"),
                new TalkChoice(16, "Thank You!"),
            ];
            gameService.getPlayerSession().ownsIngredient2 = false;
            gameService.getPlayerSession().givenIngredient2 = true;
            gameService.getPlayerSession().totalGivenIngredients++;
            if (!gameService.getPlayerSession().givenIngredient1) {
                choices.push(new TalkChoice(8, "What is the first ingredient?"));
            }
            if (!gameService.getPlayerSession().givenIngredient2) {
                choices.push(new TalkChoice(9, "What is the second ingredient?"));
            }
            if (!gameService.getPlayerSession().givenIngredient3) {
                choices.push(new TalkChoice(10, "What is the third ingredient?"));
            }

            if (gameService.getPlayerSession().ownsIngredient1) {
                choices.push(new TalkChoice(12, "I have the first ingredient."));
            }

            if (gameService.getPlayerSession().ownsIngredient3) {
                choices.push(new TalkChoice(14, "I have the third ingredient."));
            }

            return new TalkActionResult(
                this,
                [
                    "You: Here, i found some milk",
                    "Scientist: Great, I can use this for my potion! Only one more!",
                ],
                choices
            );
        }
        else if (choiceId === 13 && gameService.getPlayerSession().totalGivenIngredients === 2) {
            const choices: TalkChoice[] = [
                new TalkChoice(11, "I'm leaving"),
                new TalkChoice(16, "Thank You!"),
            ];
            gameService.getPlayerSession().ownsIngredient2 = false;
            gameService.getPlayerSession().givenIngredient2 = true;
            gameService.getPlayerSession().totalGivenIngredients++;
            if (!gameService.getPlayerSession().givenIngredient1) {
                choices.push(new TalkChoice(8, "What is the first ingredient?"));
            }
            if (!gameService.getPlayerSession().givenIngredient2) {
                choices.push(new TalkChoice(9, "What is the second ingredient?"));
            }
            if (!gameService.getPlayerSession().givenIngredient3) {
                choices.push(new TalkChoice(10, "What is the third ingredient?"));
            }

            if (gameService.getPlayerSession().ownsIngredient1) {
                choices.push(new TalkChoice(12, "I have the first ingredient."));
            }

            if (gameService.getPlayerSession().ownsIngredient3) {
                choices.push(new TalkChoice(14, "I have the third ingredient."));
            }

            return new TalkActionResult(
                this,
                [
                    "You: Here, i found some milk",
                    "Scientist: Great, I've got every ingredient now and I can finally make the potion!",
                ],
                choices
            );
        }
        else if (choiceId === 14 && gameService.getPlayerSession().totalGivenIngredients === 0) {
            const choices: TalkChoice[] = [
                new TalkChoice(11, "I'm leaving"),
                new TalkChoice(16, "Thank You!"),
            ];
            gameService.getPlayerSession().ownsIngredient3 = false;
            gameService.getPlayerSession().givenIngredient3 = true;
            gameService.getPlayerSession().totalGivenIngredients++;
            if (!gameService.getPlayerSession().givenIngredient1) {
                choices.push(new TalkChoice(8, "What is the first ingredient?"));
            }
            if (!gameService.getPlayerSession().givenIngredient2) {
                choices.push(new TalkChoice(9, "What is the second ingredient?"));
            }
            if (!gameService.getPlayerSession().givenIngredient3) {
                choices.push(new TalkChoice(10, "What is the third ingredient?"));
            }

            if (gameService.getPlayerSession().ownsIngredient1) {
                choices.push(new TalkChoice(12, "I have the first ingredient."));
            }

            if (gameService.getPlayerSession().ownsIngredient2) {
                choices.push(new TalkChoice(13, "I have the second ingredient."));
            }

            if (gameService.getPlayerSession().ownsFalseIngredient) {
                choices.push(new TalkChoice(15, "I think I have the second ingredient."));
            }
            return new TalkActionResult(
                this,
                [
                    "You: Here, i found some Doxylamine hydrogen succinate",
                    "Scientist: Great, I can use this for my potion! Only two more!",
                ],
                choices
            );
        }
        else if (choiceId === 14 && gameService.getPlayerSession().totalGivenIngredients === 1) {
            const choices: TalkChoice[] = [
                new TalkChoice(11, "I'm leaving"),
                new TalkChoice(16, "Thank You!"),
            ];
            gameService.getPlayerSession().ownsIngredient3 = false;
            gameService.getPlayerSession().givenIngredient3 = true;
            gameService.getPlayerSession().totalGivenIngredients++;
            if (!gameService.getPlayerSession().givenIngredient1) {
                choices.push(new TalkChoice(8, "What is the first ingredient?"));
            }
            if (!gameService.getPlayerSession().givenIngredient2) {
                choices.push(new TalkChoice(9, "What is the second ingredient?"));
            }
            if (!gameService.getPlayerSession().givenIngredient3) {
                choices.push(new TalkChoice(10, "What is the third ingredient?"));
            }

            if (gameService.getPlayerSession().ownsIngredient1) {
                choices.push(new TalkChoice(12, "I have the first ingredient."));
            }

            if (gameService.getPlayerSession().ownsIngredient2) {
                choices.push(new TalkChoice(13, "I have the second ingredient."));
            }

            if (gameService.getPlayerSession().ownsFalseIngredient) {
                choices.push(new TalkChoice(15, "I think I have the second ingredient."));
            }

            return new TalkActionResult(
                this,
                [
                    "You: Here, i found some Doxylamine hydrogen succinate",
                    "Scientist: Great, I can use this for my potion! Only one more!",
                ],
                choices
            );
        }
        else if (choiceId === 14 && gameService.getPlayerSession().totalGivenIngredients === 2) {
            const choices: TalkChoice[] = [
                new TalkChoice(11, "I'm leaving"),
                new TalkChoice(16, "Thank You!"),
            ];
            gameService.getPlayerSession().ownsIngredient3 = false;
            gameService.getPlayerSession().givenIngredient3 = true;
            gameService.getPlayerSession().totalGivenIngredients++;
            if (!gameService.getPlayerSession().givenIngredient1) {
                choices.push(new TalkChoice(8, "What is the first ingredient?"));
            }
            if (!gameService.getPlayerSession().givenIngredient2) {
                choices.push(new TalkChoice(9, "What is the second ingredient?"));
            }
            if (!gameService.getPlayerSession().givenIngredient3) {
                choices.push(new TalkChoice(10, "What is the third ingredient?"));
            }

            if (gameService.getPlayerSession().ownsIngredient1) {
                choices.push(new TalkChoice(12, "I have the first ingredient."));
            }

            if (gameService.getPlayerSession().ownsIngredient2) {
                choices.push(new TalkChoice(13, "I have the second ingredient."));
            }

            if (gameService.getPlayerSession().ownsFalseIngredient) {
                choices.push(new TalkChoice(15, "I think I have the second ingredient."));
            }

            return new TalkActionResult(
                this,
                [
                    "You: Here, i found some Doxylamine hydrogen succinate",
                    "Scientist: Great, I've got every ingredient now and I can finally make the potion!",
                ],
                choices
            );
        }
        else if (choiceId === 15) {
            gameService.getPlayerSession().ownsFalseIngredient = false;
            const choices: TalkChoice[] = [
                new TalkChoice(11, "I'm leaving"),
                new TalkChoice(16, "Thank You!"),
            ];
            if (!gameService.getPlayerSession().givenIngredient1) {
                choices.push(new TalkChoice(8, "What is the first ingredient?"));
            }
            if (!gameService.getPlayerSession().givenIngredient2) {
                choices.push(new TalkChoice(9, "What is the second ingredient?"));
            }
            if (!gameService.getPlayerSession().givenIngredient3) {
                choices.push(new TalkChoice(10, "What is the third ingredient?"));
            }

            if (gameService.getPlayerSession().ownsIngredient1) {
                choices.push(new TalkChoice(12, "I have the first ingredient."));
            }

            if (gameService.getPlayerSession().ownsIngredient2) {
                choices.push(new TalkChoice(13, "I have the second ingredient."));
            }

            if (gameService.getPlayerSession().ownsIngredient3) {
                choices.push(new TalkChoice(14, "I have the third ingredient."));
            }

            return new TalkActionResult(
                this,
                [
                    "You: Here, i found something you could use for the potion.",
                    "Scientist: No, I don't need anything sweet.",
                    "Scientist: I just need something that is fluid.",
                ],
                choices
            );
        }
        else if (choiceId === 16) {
            gameService.getPlayerSession().ownsFalseIngredient = false;
            const choices: TalkChoice[] = [
                new TalkChoice(11, "I'm leaving"),
                new TalkChoice(16, "Thank You!"),
            ];
            if (!gameService.getPlayerSession().givenIngredient1) {
                choices.push(new TalkChoice(8, "What is the first ingredient?"));
            }
            if (!gameService.getPlayerSession().givenIngredient2) {
                choices.push(new TalkChoice(9, "What is the second ingredient?"));
            }
            if (!gameService.getPlayerSession().givenIngredient3) {
                choices.push(new TalkChoice(10, "What is the third ingredient?"));
            }

            if (gameService.getPlayerSession().ownsIngredient1) {
                choices.push(new TalkChoice(12, "I have the first ingredient."));
            }

            if (gameService.getPlayerSession().ownsIngredient2) {
                choices.push(new TalkChoice(13, "I have the second ingredient."));
            }

            if (gameService.getPlayerSession().ownsIngredient3) {
                choices.push(new TalkChoice(14, "I have the third ingredient."));
            }

            return new TalkActionResult(
                this,
                [
                    "You: Thank You! I really appreciate your help.",
                    "Scientist: Aw, shucks. That's really kind of you to say.", "It's really no trouble at all.",
                ],
                choices
            );
        }
        else if (gameService.getPlayerSession().knowsAboutIngredients) {
            gameService.getPlayerSession().talkingToScientist = true;

            const choices: TalkChoice[] = [
                new TalkChoice(11, "I'm leaving"),
                new TalkChoice(16, "Thank You!"),
            ];

            if (!gameService.getPlayerSession().givenIngredient1) {
                choices.push(new TalkChoice(8, "What is the first ingredient?"));
            }
            if (!gameService.getPlayerSession().givenIngredient2) {
                choices.push(new TalkChoice(9, "What is the second ingredient?"));
            }
            if (!gameService.getPlayerSession().givenIngredient3) {
                choices.push(new TalkChoice(10, "What is the third ingredient?"));
            }

            if (gameService.getPlayerSession().ownsIngredient1) {
                choices.push(new TalkChoice(12, "I have the first ingredient."));
            }

            if (gameService.getPlayerSession().ownsIngredient2) {
                choices.push(new TalkChoice(13, "I have the second ingredient."));
            }

            if (gameService.getPlayerSession().ownsFalseIngredient) {
                choices.push(new TalkChoice(15, "I think I have the second ingredient."));
            }

            if (gameService.getPlayerSession().ownsIngredient3) {
                choices.push(new TalkChoice(14, "I have the third ingredient."));
            }

            return new TalkActionResult(
                this,
                [
                    "You: Hello. I'm back.",
                    "Scientist: Did you find any new ingredients?",
                ],
                choices
            );
        }
        else {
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
    }

    public images(): string[] {
        return ["ResearchRoomTalk"];
    }

    public examine(): ActionResult | undefined {
        return new TextActionResult([
            "You examined the other person in the room. He is wearing a labcoat", "so you assume he is a scientist.",
        ]);
    }
}
