import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { Action } from "../../game-base/actions/Action";
import { GameObject } from "../../game-base/gameObjects/GameObject";

@Interface
export abstract class GetCoffee {
    public abstract getcoffee(): ActionResult | undefined;
}

export class GetCoffeeAction extends Action {
    public static readonly Alias: string = "get coffee";

    public constructor() {
        super(GetCoffeeAction.Alias, true);
    }

    public name(): string {
        return "Get Coffee";
    }

    public execute(_alias: string, gameObjects: GameObject[]): ActionResult | undefined {
        const gameObject: GameObject = gameObjects[0];
        if (gameObject.instanceOf(GetCoffee)) {
            const getCoffeeGameObjects: GetCoffee = gameObject as GetCoffee;

            return getCoffeeGameObjects.getcoffee();
        }
        return undefined;
    }
}
