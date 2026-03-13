
    // Convert string to boolean properly using a function
    export function toBoolean(value: unknown): boolean {
      return typeof value === 'string'
        ? value.toLowerCase() === 'true'
        : Boolean(value);
    }