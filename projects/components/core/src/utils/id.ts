let idCount = 0;
/**
 * Generates a unique ID with the format 'dfId-[counter]'.
 *
 * @returns The generated ID.
 */
export const generateId = () => `dfId-${idCount++}`;
