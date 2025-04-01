import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { Action } from "../../game-base/actions/Action";
import { GameObject } from "../../game-base/gameObjects/GameObject";

@Interface
export abstract class UseKey {
    public abstract usekey(): ActionResult | undefined;
}

export class UseKeyAction extends Action {
    public static readonly Alias: string = "use key";

    public constructor() {
        super(UseKeyAction.Alias, true);
    }

    public name(): string {
        return "Use Key";
    }

    public execute(_alias: string, gameObjects: GameObject[]): ActionResult | undefined {
        const gameObject: GameObject = gameObjects[0];
        if (gameObject.instanceOf(UseKey)) {
            const useKeyGameObjects: UseKey = gameObject as UseKey;

            return useKeyGameObjects.usekey();
        }
        return undefined;
    }
}
