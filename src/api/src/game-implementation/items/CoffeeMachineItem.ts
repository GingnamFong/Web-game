import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { Examine } from "../../game-base/actions/ExamineAction";
import { Item } from "../../game-base/gameObjects/Item";
import { gameService } from "../../global";
import { GetCoffee } from "../actions/GetCoffeeAction";
import { Take } from "../actions/TakeAction";

export class CoffeeMachineItem extends Item implements Examine, Take, GetCoffee {
    public static readonly Alias: string = "coffeeMachineItem";

    public constructor() {
        super(CoffeeMachineItem.Alias);
    }

    public name(): string {
        return "Coffee Machine";
    }

    public examine(): ActionResult | undefined {
        return new TextActionResult([
            "You examine the coffee machine, in awe of its design and functionality.", "This marvel of modern engineering delivers barista-quality coffee right", "in your space. With advanced brewing technology, every cup is rich,", "flavorful, and perfectly balanced. Its sleek design and user-friendly", "interface make it a standout addition to any workspace.", "You quickly recover from your admiration and continue with your day.",
        ]);
    }

    public take(): ActionResult | undefined {
        return new TextActionResult([
            "Because you were so fixated on the coffee machine you try to take", "the coffee machine with you, but the machine is so heavy carry around", "all day you decide leave it.",
        ]);
    }

    public getcoffee(): ActionResult | undefined {
        if (gameService.getPlayerSession().knowsAboutCoffee && gameService.getPlayerSession().ownsCoffeeMug && gameService.getPlayerSession().ownsCoffee) {
            gameService.getPlayerSession().ownsCoffeeMug = false;
            gameService.getPlayerSession().ownsCoffee = true;
            return new TextActionResult([
                "You already have a cup of coffee.",
            ]);
        }
        else if (gameService.getPlayerSession().knowsAboutCoffee && gameService.getPlayerSession().ownsCoffeeMug && gameService.getPlayerSession().ownsPotion && !gameService.getPlayerSession().ownsCoffee && !gameService.getPlayerSession().ownsMixedCoffee) {
            gameService.getPlayerSession().ownsCoffeeMug = false;
            gameService.getPlayerSession().ownsPotion = false;
            gameService.getPlayerSession().ownsMixedCoffee = true;
            return new TextActionResult([
                "You used the coffee cup to hold the coffee and now you have a hot cup of coffee",
                "You then combined the potion with the coffee and maybe we could use this coffee on the guard!",
            ]);
        }
        else if (gameService.getPlayerSession().knowsAboutCoffee && gameService.getPlayerSession().ownsCoffeeMug && gameService.getPlayerSession().ownsFalseIngredient2 && !gameService.getPlayerSession().ownsCoffee && !gameService.getPlayerSession().ownsMixedCoffee) {
            gameService.getPlayerSession().ownsCoffeeMug = false;
            gameService.getPlayerSession().ownsCoffeeWithSugar = true;
            return new TextActionResult([
                "You used the coffee cup to hold the coffee and now you have a hot cup of coffee",
                "You then combined the sugar with the coffee and maybe we could use this coffee on the guard!",
            ]);
        }
        else if (gameService.getPlayerSession().knowsAboutCoffee && gameService.getPlayerSession().ownsCoffeeMug && gameService.getPlayerSession().ownsIngredient2 && !gameService.getPlayerSession().ownsCoffee && !gameService.getPlayerSession().ownsMixedCoffee) {
            gameService.getPlayerSession().ownsCoffeeMug = false;
            gameService.getPlayerSession().ownsCoffeeWithMilk = true;
            return new TextActionResult([
                "You used the coffee cup to hold the coffee and now you have a hot cup of coffee",
                "You then combined the milk with the coffee and maybe we could use this coffee on the guard!",
            ]);
        }
        else if (gameService.getPlayerSession().knowsAboutCoffee && gameService.getPlayerSession().ownsCoffeeMug && !gameService.getPlayerSession().ownsCoffee && !gameService.getPlayerSession().ownsMixedCoffee) {
            gameService.getPlayerSession().ownsCoffeeMug = false;
            gameService.getPlayerSession().ownsCoffee = true;
            return new TextActionResult([
                "You used the coffee cup to hold the coffee and now you have a hot cup of coffee",
            ]);
        }
        else {
            return new TextActionResult([
                "You tried to use the coffee machine.", "Unfortunately, you can't hold scalding hot coffee in your hands", "and then just put in your inventory.", "Perhaps you could look for something that can hold coffee somewhere else.",
            ]);
        }
    }
}
