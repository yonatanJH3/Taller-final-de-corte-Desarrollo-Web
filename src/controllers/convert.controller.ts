import { Request, Response } from "express";
import { convertCtoF, convertFtoC, convertKmToMiles } from "../utils/conversions";

export const celsiusToFahrenheit = (req: Request, res: Response) => {
  const value = parseFloat(req.params.value);
  if (isNaN(value)) return res.status(400).json({ error: "Valor inválido" });

  res.json({ result: convertCtoF(value) });
};

export const fahrenheitToCelsius = (req: Request, res: Response) => {
  const value = parseFloat(req.params.value);
  if (isNaN(value)) return res.status(400).json({ error: "Valor inválido" });

  res.json({ result: convertFtoC(value) });
};

export const kmToMiles = (req: Request, res: Response) => {
  const value = parseFloat(req.params.value);
  if (isNaN(value)) return res.status(400).json({ error: "Valor inválido" });

  res.json({ result: convertKmToMiles(value) });
};