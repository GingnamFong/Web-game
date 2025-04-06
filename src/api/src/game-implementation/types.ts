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
    foundKey: boolean;
    foundPaper: boolean;
    foundSwitch: boolean;
    openedDoor: boolean;
    openedExitDoor: boolean;
    openedSecretDoor: boolean;
    openedCabinet: boolean;
    talkingToScientist: boolean;
    talkingToGuard: boolean;
    talkingToPrisoner: boolean;
    talkedWithPrisoner: boolean;
    knowsAboutIngredients: boolean;
    knowsAboutCoffee: boolean;
    knowsAboutSwitch: boolean;
    knowsAboutPrisoner: boolean;
    givenIngredient1: boolean;
    givenIngredient2: boolean;
    givenIngredient3: boolean;
    totalGivenIngredients: number;
    currentFrame: number;
    currentFrame2: number;
    currentFrame3: number;
    currentFrameImage: string;
    currentFrameImage2: string;
    currentFrameImage3: string;
    totalGivenCoffee: number;
    BeginKamerClear: boolean;
    examinedGarbageCan: boolean;
    defeatedGuard: boolean;
    helpedPrisoner: boolean;
    savedPrisoner: boolean;
    /** Alias of the room the player is in */
    currentRoom: string;
    introClear: boolean;
    /** List of game object aliases the player owns */
    inventory: string[];
    ownsCoffeeMug: boolean;
    ownsCoffee: boolean;
    ownsCoffeeWithSugar: boolean;
    ownsCoffeeWithMilk: boolean;
    ownsMixedCoffee: boolean;
    ownsIngredient1: boolean;
    ownsIngredient2: boolean;
    ownsIngredient3: boolean;
    ownsFalseIngredient1: boolean;
    ownsFalseIngredient2: boolean;
    ownsPotion: boolean;
    ownsKey: boolean;
};
