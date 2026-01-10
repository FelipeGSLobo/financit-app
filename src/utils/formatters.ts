export const currencyMask = (value: string) => {
    const numeric = value.replace(/\D/g, "");
    const numberValue = parseFloat(numeric) / 100;

    return numberValue.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL",
    });
};

export const formatCurrency = (value: number) => {
    return value.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL",
    });
};

export const parseCurrency = (formatted: string) => {
    const numeric = formatted.replace(/\D/g, "");

    return Number(numeric) / 100;
};
