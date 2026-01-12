export function checkEntity<T>(entity: T, message: string): asserts entity is NonNullable<T> {
    if (entity === null || entity === undefined) {
        throw new Error(message);
    }
}

export function useError() {
    return { checkEntity };
}
