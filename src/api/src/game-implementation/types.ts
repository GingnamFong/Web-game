/**
 * Represents all data that should be stored for a player
 *
 * @remarks Can only contain JSON data types
 */
export type PlayerSession = {
    /** Checks status of player */
    talkingToScientist: boolean;
    talkingToGuard: boolean;
    knowsAboutIngredients: boolean;
    knowsAboutCoffee: boolean;
    ownsCoffee: boolean;
    ownsIngredient1: boolean;
    ownsIngredient2: boolean;
    ownsIngredient3: boolean;
    givenIngredient1: boolean;
    givenIngredient2: boolean;
    givenIngredient3: boolean;
    totalGivenIngredients: number;
    totalGivenCoffee: number;
    BeginKamerClear: boolean;
    /** Alias of the room the player is in */
    currentRoom: string;
    /** List of game object aliases the player owns */
    inventory: string[];
    foundPlant: boolean;
    foundCode: boolean;
    openedDoor: boolean;
};
