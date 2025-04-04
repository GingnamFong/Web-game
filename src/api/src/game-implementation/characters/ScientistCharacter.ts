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
                    "<span class='talk'><span class='player'>You:</span> Who are you?</span>",
                    "<span class='talk'><span class='scientist'>Scientist:</span> I'm a scientist! If you need anything just ask me.</span>",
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
                    "<span class='talk'><span class='player'>You:</span> Ok. I'm leaving now</span>",
                    "<span class='talk'><span class='scientist'>Scientist:</span> Bye!</span>",
                ]
            );
        }
        else if (choiceId === 3) {
            return new TalkActionResult(
                this,
                [
                    "<span class='talk'><span class='player'>You:</span> Where am I? What is this place?</span>",
                    "<span class='talk'><span class='scientist'>Scientist:</span> You are in a laboratory. This is the research room where I do all of my experiments</span>",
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
                    "<span class='talk'><span class='player'>You:</span> I need to get the out of here, can you help me escape?</span>",
                    "<span class='talk'><span class='scientist'>Scientist:</span> Well, that's tricky because there's a guard protecting the exit, and the door is locked with a key that only the guard has.</span>",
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
                    "<span class='talk'><span class='player'>You:</span> I really need to get out of here. Is there really no way you could help me?</span>",
                    "<span class='talk'><span class='scientist'>Scientist:</span> Hmm... perhaps there is one thing i can do.</span>",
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
                    "<span class='talk'><span class='player'>You:</span> And that's?</span>",
                    "<span class='talk'><span class='scientist'>Scientist:</span> I’m currently busy making a sleep potion. If you help me find the ingredients, maybe I can give you a sample.</span>",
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
                    "<span class='talk'><span class='player'>You:</span> What do you need for the potion?</span>",
                    "<span class='talk'><span class='scientist'>Scientist:</span> I am pretty far with the potion already, I just need three more ingredients for the potion. I know they're somewhere in the lab I just don't exactly know where.</span>",
                ],
                [
                    new TalkChoice(11, "I'm leaving"),
                    new TalkChoice(8, "What is the first ingredient?"),
                    new TalkChoice(9, "What is the second ingredient?"),
                    new TalkChoice(10, "What is the third ingredient?"),
                ]
            );
        }
        else if (choiceId === 8) {
            const choices: TalkChoice[] = [
                new TalkChoice(11, "I'm leaving"),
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

            if (gameService.getPlayerSession().ownsFalseIngredient1 && !gameService.getPlayerSession().givenIngredient2) {
                choices.push(new TalkChoice(15, "I think I have the second ingredient."));
            }

            if (gameService.getPlayerSession().ownsFalseIngredient2 && !gameService.getPlayerSession().givenIngredient2) {
                choices.push(new TalkChoice(15, "I think I have the second ingredient."));
            }

            if (gameService.getPlayerSession().ownsIngredient3) {
                choices.push(new TalkChoice(14, "I have the third ingredient."));
            }

            return new TalkActionResult(
                this,
                [
                    "<span class='talk'><span class='player'>You: </span> What is the first ingredient?</span>",
                    "<span class='talk'><span class='scientist'>Scientist:</span> I need some sort of plant, so I can grind it into a powder for the potion.</span",
                ],
                choices
            );
        }
        else if (choiceId === 9) {
            const choices: TalkChoice[] = [
                new TalkChoice(11, "I'm leaving"),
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

            if (gameService.getPlayerSession().ownsFalseIngredient1 && !gameService.getPlayerSession().givenIngredient2) {
                choices.push(new TalkChoice(15, "I think I have the second ingredient."));
            }

            if (gameService.getPlayerSession().ownsFalseIngredient2 && !gameService.getPlayerSession().givenIngredient2) {
                choices.push(new TalkChoice(15, "I think I have the second ingredient."));
            }

            if (gameService.getPlayerSession().ownsIngredient3) {
                choices.push(new TalkChoice(14, "I have the third ingredient."));
            }

            return new TalkActionResult(
                this,
                [
                    "<span class='talk'><span class='player'>You:</span> What is the second ingredient?</span>",
                    "<span class='talk'><span class='scientist'>Scientist:</span> I need some thick fluid that can help raise the pH value of the potion and calm the acids from becoming a very unstable potion</span",
                ],
                choices
            );
        }
        else if (choiceId === 10) {
            const choices: TalkChoice[] = [
                new TalkChoice(11, "I'm leaving"),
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

            if (gameService.getPlayerSession().ownsFalseIngredient1 && !gameService.getPlayerSession().givenIngredient2) {
                choices.push(new TalkChoice(15, "I think I have the second ingredient."));
            }

            if (gameService.getPlayerSession().ownsFalseIngredient2 && !gameService.getPlayerSession().givenIngredient2) {
                choices.push(new TalkChoice(15, "I think I have the second ingredient."));
            }

            if (gameService.getPlayerSession().ownsIngredient3) {
                choices.push(new TalkChoice(14, "I have the third ingredient."));
            }

            return new TalkActionResult(
                this,
                [
                    "<span class='talk'><span class='player'>You:</span> What is the third ingredient?</span>",
                    "<span class='talk'><span class='scientist'>Scientist:</span> I need a chemical that can block specific brain receptors to ensure the potion is effective.</span",
                ],
                choices
            );
        }
        else if (choiceId === 11) {
            gameService.getPlayerSession().talkingToScientist = false;
            return new TextActionResult(
                [
                    "<span class='talk'><span class='player'>You:</span> I will be right back with those ingredients!</span>",
                    "<span class='talk'><span class='scientist'>Scientist:</span> Okay, see you soon.</span",
                ]
            );
        }
        else if (choiceId === 12 && gameService.getPlayerSession().totalGivenIngredients === 0) {
            const choices: TalkChoice[] = [
                new TalkChoice(11, "I'm leaving"),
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

            if (gameService.getPlayerSession().ownsFalseIngredient1 && !gameService.getPlayerSession().givenIngredient2) {
                choices.push(new TalkChoice(15, "I think I have the second ingredient."));
            }

            if (gameService.getPlayerSession().ownsFalseIngredient2 && !gameService.getPlayerSession().givenIngredient2) {
                choices.push(new TalkChoice(15, "I think I have the second ingredient."));
            }

            if (gameService.getPlayerSession().ownsIngredient3) {
                choices.push(new TalkChoice(14, "I have the third ingredient."));
            }

            return new TalkActionResult(
                this,
                [
                    "<span class='talk'><span class='player'>You:</span> Here, i found some lavender</span>",
                    "<span class='talk'><span class='scientist'>Scientist:</span> Great, I can use this for my potion! Only two more!</span",
                ],
                choices
            );
        }
        else if (choiceId === 12 && gameService.getPlayerSession().totalGivenIngredients === 1) {
            const choices: TalkChoice[] = [
                new TalkChoice(11, "I'm leaving"),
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

            if (gameService.getPlayerSession().ownsFalseIngredient1 && !gameService.getPlayerSession().givenIngredient2) {
                choices.push(new TalkChoice(15, "I think I have the second ingredient."));
            }

            if (gameService.getPlayerSession().ownsFalseIngredient2 && !gameService.getPlayerSession().givenIngredient2) {
                choices.push(new TalkChoice(15, "I think I have the second ingredient."));
            }

            if (gameService.getPlayerSession().ownsIngredient3) {
                choices.push(new TalkChoice(14, "I have the third ingredient."));
            }

            return new TalkActionResult(
                this,
                [
                    "<span class='talk'><span class='player'>You:</span> Here, i found some lavender</span>",
                    "<span class='talk'><span class='scientist'>Scientist:</span> Great, I can use this for my potion! Only one more!</span",
                ],
                choices
            );
        }
        else if (choiceId === 12 && gameService.getPlayerSession().totalGivenIngredients === 2) {
            const choices: TalkChoice[] = [
                new TalkChoice(17, "I'm leaving"),
                new TalkChoice(16, "Thank You!"),
            ];
            gameService.getPlayerSession().ownsIngredient1 = false;
            gameService.getPlayerSession().givenIngredient1 = true;
            gameService.getPlayerSession().totalGivenIngredients++;
            gameService.getPlayerSession().ownsPotion = true;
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

            if (gameService.getPlayerSession().ownsFalseIngredient1 && !gameService.getPlayerSession().givenIngredient2) {
                choices.push(new TalkChoice(15, "I think I have the second ingredient."));
            }

            if (gameService.getPlayerSession().ownsFalseIngredient2 && !gameService.getPlayerSession().givenIngredient2) {
                choices.push(new TalkChoice(15, "I think I have the second ingredient."));
            }

            if (gameService.getPlayerSession().ownsIngredient3) {
                choices.push(new TalkChoice(14, "I have the third ingredient."));
            }

            return new TalkActionResult(
                this,
                [
                    "<span class='talk'><span class='player'>You:</span> Here, i found some lavender</span>",
                    "<span class='talk'><span class='scientist'>Scientist:</span> Great, I've got every ingredient now and I can finally make the potion!</span",
                    "<span class='talk'><span class='scientist'>Scientist:</span> .......</span",
                    "<span class='talk'><span class='scientist'>Scientist:</span> There you go, here is the potion! You've earned it!</span",
                ],
                choices
            );
        }
        else if (choiceId === 13 && gameService.getPlayerSession().totalGivenIngredients === 0) {
            const choices: TalkChoice[] = [
                new TalkChoice(11, "I'm leaving"),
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
                    "<span class='talk'><span class='player'>You:</span> Here, i found some milk</span>",
                    "<span class='talk'><span class='scientist'>Scientist:</span> Great, I can use this for my potion! Only two more!</span",
                ],
                choices
            );
        }
        else if (choiceId === 13 && gameService.getPlayerSession().totalGivenIngredients === 1) {
            const choices: TalkChoice[] = [
                new TalkChoice(11, "I'm leaving"),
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
                    "<span class='talk'><span class='player'>You:</span> Here, i found some milk</span>",
                    "<span class='talk'><span class='scientist'>Scientist:</span> Great, I can use this for my potion! Only one more!</span",
                ],
                choices
            );
        }
        else if (choiceId === 13 && gameService.getPlayerSession().totalGivenIngredients === 2) {
            const choices: TalkChoice[] = [
                new TalkChoice(17, "I'm leaving"),
                new TalkChoice(16, "Thank You!"),
            ];
            gameService.getPlayerSession().ownsIngredient2 = false;
            gameService.getPlayerSession().givenIngredient2 = true;
            gameService.getPlayerSession().totalGivenIngredients++;
            gameService.getPlayerSession().ownsPotion = true;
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
                    "<span class='talk'><span class='player'>You:</span> Here, i found some milk</span>",
                    "<span class='talk'><span class='scientist'>Scientist:</span> Great, I've got every ingredient now and I can finally make the potion!</span",
                    "<span class='talk'><span class='scientist'>Scientist:</span> .......</span",
                    "<span class='talk'><span class='scientist'>Scientist:</span> There you go, here is the sleep potion! You've earned it!</span",
                ],
                choices
            );
        }
        else if (choiceId === 14 && gameService.getPlayerSession().totalGivenIngredients === 0) {
            const choices: TalkChoice[] = [
                new TalkChoice(11, "I'm leaving"),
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

            if (gameService.getPlayerSession().ownsFalseIngredient1 && !gameService.getPlayerSession().givenIngredient2) {
                choices.push(new TalkChoice(15, "I think I have the second ingredient."));
            }

            if (gameService.getPlayerSession().ownsFalseIngredient2 && !gameService.getPlayerSession().givenIngredient2) {
                choices.push(new TalkChoice(15, "I think I have the second ingredient."));
            }

            return new TalkActionResult(
                this,
                [
                    "<span class='talk'><span class='player'>You:</span> Here, i found some Doxylamine hydrogen succinate</span>",
                    "<span class='talk'><span class='scientist'>Scientist:</span> Great, I can use this for my potion! Only two more!</span",
                ],
                choices
            );
        }
        else if (choiceId === 14 && gameService.getPlayerSession().totalGivenIngredients === 1) {
            const choices: TalkChoice[] = [
                new TalkChoice(11, "I'm leaving"),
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

            if (gameService.getPlayerSession().ownsFalseIngredient1 && !gameService.getPlayerSession().givenIngredient2) {
                choices.push(new TalkChoice(15, "I think I have the second ingredient."));
            }

            if (gameService.getPlayerSession().ownsFalseIngredient2 && !gameService.getPlayerSession().givenIngredient2) {
                choices.push(new TalkChoice(15, "I think I have the second ingredient."));
            }

            return new TalkActionResult(
                this,
                [
                    "<span class='talk'><span class='player'>You:</span> Here, i found some Doxylamine hydrogen succinate</span>",
                    "<span class='talk'><span class='scientist'>Scientist:</span> Great, I can use this for my potion! Only one more!</span",
                ],
                choices
            );
        }
        else if (choiceId === 14 && gameService.getPlayerSession().totalGivenIngredients === 2) {
            const choices: TalkChoice[] = [
                new TalkChoice(17, "I'm leaving"),
                new TalkChoice(16, "Thank You!"),
            ];
            gameService.getPlayerSession().ownsIngredient3 = false;
            gameService.getPlayerSession().givenIngredient3 = true;
            gameService.getPlayerSession().totalGivenIngredients++;
            gameService.getPlayerSession().ownsPotion = true;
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

            if (gameService.getPlayerSession().ownsFalseIngredient1 && !gameService.getPlayerSession().givenIngredient2) {
                choices.push(new TalkChoice(15, "I think I have the second ingredient."));
            }

            if (gameService.getPlayerSession().ownsFalseIngredient2 && !gameService.getPlayerSession().givenIngredient2) {
                choices.push(new TalkChoice(15, "I think I have the second ingredient."));
            }

            return new TalkActionResult(
                this,
                [
                    "<span class='talk'><span class='player'>You:</span> Here, i found some Doxylamine hydrogen succinate</span>",
                    "<span class='talk'><span class='scientist'>Scientist:</span> Great, I've got every ingredient now and I can finally make the potion!</span",
                    "<span class='talk'><span class='scientist'>Scientist:</span> .......</span",
                    "<span class='talk'><span class='scientist'>Scientist:</span> There you go, here is the potion! You've earned it!</span",
                ],
                choices
            );
        }
        else if (choiceId === 15) {
            gameService.getPlayerSession().ownsFalseIngredient1 = false;
            gameService.getPlayerSession().ownsFalseIngredient2 = false;
            const choices: TalkChoice[] = [
                new TalkChoice(11, "I'm leaving"),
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

            if (gameService.getPlayerSession().ownsFalseIngredient1 && !gameService.getPlayerSession().givenIngredient2) {
                choices.push(new TalkChoice(15, "I think I have the second ingredient."));
            }

            if (gameService.getPlayerSession().ownsFalseIngredient2 && !gameService.getPlayerSession().givenIngredient2) {
                choices.push(new TalkChoice(15, "I think I have the second ingredient."));
            }

            if (gameService.getPlayerSession().ownsIngredient3) {
                choices.push(new TalkChoice(14, "I have the third ingredient."));
            }

            return new TalkActionResult(
                this,
                [
                    "<span class='talk'><span class='player'>You:</span> Here, i found something you could use for the potion.</span>",
                    "<span class='talk'><span class='scientist'>Scientist:</span> No, I don't need anything sweet.</span",
                    "<span class='talk'><span class='scientist'>Scientist:</span> I just need something that is fluid.</span",
                ],
                choices
            );
        }
        else if (choiceId === 16) {
            const choices: TalkChoice[] = [
                new TalkChoice(17, "I'm leaving"),
                new TalkChoice(16, "Thank You!"),
            ];

            return new TalkActionResult(
                this,
                [
                    "<span class='talk'><span class='player'>You:</span> Thank You! I really appreciate your help.</span>",
                    "<span class='talk'><span class='scientist'>Scientist:</span> Aw, shucks. That's really kind of you to say.</span",
                    "<span class='talk'><span class='scientist'>Scientist:</span> It's really no trouble at all.</span",
                ],
                choices
            );
        }
        else if (choiceId === 17) {
            gameService.getPlayerSession().talkingToScientist = false;
            return new TextActionResult(
                [
                    "<span class='talk'><span class='player'>You:</span> Thank you for the potion!</span>",
                    "<span class='talk'><span class='scientist'>Scientist:</span> No problem!</span",
                ]
            );
        }
        else if (gameService.getPlayerSession().ownsPotion) {
            gameService.getPlayerSession().talkingToScientist = true;
            const choices: TalkChoice[] = [
                new TalkChoice(17, "I'm leaving"),
                new TalkChoice(16, "Thank You!"),
            ];

            return new TalkActionResult(
                this,
                [
                    "<span class='talk'><span class='player'>You:</span> Hello, I'm back</span>",
                    "<span class='talk'><span class='scientist'>Scientist:</span> Did you need anything else?</span",
                ],
                choices
            );
        }
        else if (gameService.getPlayerSession().knowsAboutIngredients) {
            gameService.getPlayerSession().talkingToScientist = true;
            const choices: TalkChoice[] = [
                new TalkChoice(11, "I'm leaving"),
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

            if (gameService.getPlayerSession().ownsFalseIngredient1 && !gameService.getPlayerSession().givenIngredient2) {
                choices.push(new TalkChoice(15, "I think I have the second ingredient."));
            }

            if (gameService.getPlayerSession().ownsFalseIngredient2 && !gameService.getPlayerSession().givenIngredient2) {
                choices.push(new TalkChoice(15, "I think I have the second ingredient."));
            }

            if (gameService.getPlayerSession().ownsIngredient3) {
                choices.push(new TalkChoice(14, "I have the third ingredient."));
            }

            return new TalkActionResult(
                this,
                [
                    "<span class='talk'><span class='player'>You:</span> Hello, I'm back</span>",
                    "<span class='talk'><span class='scientist'>Scientist:</span> Did you find any new ingredients?</span",
                ],
                choices
            );
        }
        else {
            return new TalkActionResult(
                this,
                [
                    "You tried talking to the scientist",
                    "<span class='talk'><span class='player'>You:</span> Hello.</span>",
                    "<span class='talk'><span class='scientist'>Scientist:</span> Hi.</span",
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
