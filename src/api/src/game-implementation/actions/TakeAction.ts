import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { Action } from "../../game-base/actions/Action";
import { GameObject } from "../../game-base/gameObjects/GameObject";

@Interface
export abstract class Take {
    public abstract take(): ActionResult | undefined;
}

export class TakeAction extends Action {
    public static readonly Alias: string = "take";

    public constructor() {
        super(TakeAction.Alias, true);
    }

    public name(): string {
        return "Take";
    }

    public execute(_alias: string, gameObjects: GameObject[]): ActionResult | undefined {
        const gameObject: GameObject = gameObjects[0];
        if (gameObject.instanceOf(Take)) {
            const takeGameObjects: Take = gameObject as Take;

            return takeGameObjects.take();
        }
        return undefined;
    }
}
