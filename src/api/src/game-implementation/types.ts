/**
 * Represents all data that should be stored for a player
 *
 * @remarks Can only contain JSON data types
 */
export type PlayerSession = {
    /** Checks status of player */
    foundPlant: boolean;
    foundCabinet: boolean;
    foundMugs: boolean;
    foundCode: boolean;
    foundChemical: boolean;
    foundKey: boolean;
    openedDoor: boolean;
    openedExitDoor: boolean;
    openedCabinet: boolean;
    talkingToScientist: boolean;
    talkingToGuard: boolean;
    knowsAboutIngredients: boolean;
    knowsAboutCoffee: boolean;
    givenIngredient1: boolean;
    givenIngredient2: boolean;
    givenIngredient3: boolean;
    totalGivenIngredients: number;
    currentFrame: number;
    currentFrameImage: string;
    totalGivenCoffee: number;
    BeginKamerClear: boolean;
    defeatedGuard: boolean;
    /** Alias of the room the player is in */
    currentRoom: string;
    introClear: boolean;
    /** List of game object aliases the player owns */
    inventory: string[];
    ownsCoffeeMug: boolean;
    ownsCoffee: boolean;
    ownsMixedCoffee: boolean;
    ownsIngredient1: boolean;
    ownsIngredient2: boolean;
    ownsIngredient3: boolean;
    ownsFalseIngredient: boolean;
    ownsPotion: boolean;
    ownsKey: boolean;
};
