import { Request, Response } from "express";
import * as models from "../models";

class CaregiverController {
  async findAll(_req: Request, res: Response) {
    try {
      const caregivers = await models.caregivers.findAll();
      res.status(200).send({
        status: "success",
        results: caregivers.length,
        caregivers,
      });
    } catch (err) {
      res.status(500).send({
        status: "error",
        message:
          err.message ||
          "An error occurred when retrieving the caregivers model",
      });
    }
  }
}

export default new CaregiverController();
