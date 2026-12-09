export interface Car
{
    id: number;
    brand: string;
    price: number;
    year: number;
}

export type CarCreate = Omit<Car, "id">;

export const CAR_LIMITS =
{
    brand: { min: 1, max: 20, pattern: /^[a-zA-Zа-яА-ЯЁёІіЇїЄєҐґ]{1,20}$/ },
    price: { min: 0, max: 1_000_000 },
    year: { min: 1990, max: 2026 },
} as const;

export type CarField = keyof CarCreate;

export interface CarFormState
{
    errors?: Partial<Record<CarField, string>>;
    message?: string;
    values?: { brand: string; price: string; year: string };
}
