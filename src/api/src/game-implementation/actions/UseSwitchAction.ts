import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { Action } from "../../game-base/actions/Action";
import { GameObject } from "../../game-base/gameObjects/GameObject";

@Interface
export abstract class UseSwitch {
    public abstract useswitch(): ActionResult | undefined;
}

export class UseSwitchAction extends Action {
    public static readonly Alias: string = "use switch";

    public constructor() {
        super(UseSwitchAction.Alias, true);
    }

    public name(): string {
        return "Use Switch";
    }

    public execute(_alias: string, gameObjects: GameObject[]): ActionResult | undefined {
        const gameObject: GameObject = gameObjects[0];
        if (gameObject.instanceOf(UseSwitch)) {
            const useSwitchGameObjects: UseSwitch = gameObject as UseSwitch;

            return useSwitchGameObjects.useswitch();
        }
        return undefined;
    }
}
