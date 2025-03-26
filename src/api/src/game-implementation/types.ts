/**
 * Represents all data that should be stored for a player
 *
 * @remarks Can only contain JSON data types
 */
export type PlayerSession = {
    talkingToScientist: boolean;
    currentFrame: number;
    currentFrameImage: string;
    /** Alias of the room the player is in */
    currentRoom: string;
    /** List of game object aliases the player owns */
    inventory: string[];
    foundCode: boolean;
    openedDoor: boolean;
    BeginKamerClear: boolean;
    introClear: boolean;
};
