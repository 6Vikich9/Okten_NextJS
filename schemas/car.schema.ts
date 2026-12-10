import Joi from "joi";
import { CAR_LIMITS, type CarCreate } from "@/types/car";

const { brand, price, year } = CAR_LIMITS;

export const carSchema = Joi.object<CarCreate>(
 {
    brand: Joi.string()
        .trim()
        .min(brand.min)
        .max(brand.max)
        .pattern(brand.pattern)
        .required()
        .messages(
        {
            "string.base": "Brand must be a text",
            "string.empty": "Brand is required",
            "any.required": "Brand is required",
            "string.min": `Brand must be at least ${brand.min} character`,
            "string.max": `Brand must be at most ${brand.max} characters`,
            "string.pattern.base": "Brand can contain only letters",
        }),

    price: Joi.number()
        .integer()
        .min(price.min)
        .max(price.max)
        .required()
        .messages(
         {
            "number.base": "Price is required and must be a number",
            "number.integer": "Price must be an integer",
            "number.min": `Price must be at least ${price.min}`,
            "number.max": `Price must be at most ${price.max}`,
            "any.required": "Price is required",
        }),

    year: Joi.number()
        .integer()
        .min(year.min)
        .max(year.max)
        .required()
        .messages(
         {
            "number.base": "Year is required and must be a number",
            "number.integer": "Year must be an integer",
            "number.min": `Year must be at least ${year.min}`,
            "number.max": `Year must be at most ${year.max}`,
            "any.required": "Year is required",
        }),
});
