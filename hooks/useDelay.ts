async function delay(ms: number) {
    return new Promise((resolve) => setTimeout(resolve, ms));
}

export function useDelay() {
    return { delay };
}
