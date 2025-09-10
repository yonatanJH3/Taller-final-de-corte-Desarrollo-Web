import { Router } from "express";
import { celsiusToFahrenheit, fahrenheitToCelsius, kmToMiles } from "../controllers/convert.controller";

const router = Router();

router.get("/celsius-to-fahrenheit/:value", celsiusToFahrenheit);
router.get("/fahrenheit-to-celsius/:value", fahrenheitToCelsius);
router.get("/km-to-miles/:value", kmToMiles);

export default router;