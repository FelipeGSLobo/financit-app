export const predictCategory = (description: string, history: any[]) => {
    const found = history.find((item) =>
        item.description.toLowerCase().includes(description.toLowerCase())
    );
    return found ? found.category_id : null;
};
