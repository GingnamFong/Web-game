import { Action } from "../../game-base/actions/Action";
import { SwitchPageActionResult } from "../actionResults/SwitchPageActionResult";
import { Page } from "../../../src/../../web/src/enums/Page";
import { ActionResult } from "../../game-base/actionResults/ActionResult";

export class UseMapAction extends Action {
    public static readonly Alias: string = "use map";

    public constructor() {
        super(UseMapAction.Alias, false);
    }

    public name(): string {
        return "Use Map";
    }

    public execute(): ActionResult {
        return new SwitchPageActionResult(Page.Map);
    }
}
