import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { Action } from "../../game-base/actions/Action";
import { GameObject } from "../../game-base/gameObjects/GameObject";

@Interface
export abstract class UseCode {
    public abstract usecode(): ActionResult | undefined;
}

export class UseCodeAction extends Action {
    public static readonly Alias: string = "use code";

    public constructor() {
        super(UseCodeAction.Alias, true);
    }

    public name(): string {
        return "Use Code";
    }

    public execute(_alias: string, gameObjects: GameObject[]): ActionResult | undefined {
        const gameObject: GameObject = gameObjects[0];
        if (gameObject.instanceOf(UseCode)) {
            const useCodeGameObjects: UseCode = gameObject as UseCode;

            return useCodeGameObjects.usecode();
        }
        return undefined;
    }
}
