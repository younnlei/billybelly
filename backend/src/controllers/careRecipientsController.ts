import { Request, Response } from "express";
import * as models from "../models";

class CareRecipientController {
  async findAll(_req: Request, res: Response) {
    try {
      const care_recipients = await models.care_recipients.findAll();
      res.status(200).send({
        status: "success",
        results: care_recipients.length,
        care_recipients,
      });
    } catch (err: any) {
      res.status(500).send({
        status: "error",
        message:
          (err as Error).message ||
          "An error occurred when retrieving the care recipients model",
      });
    }
  }
}

export default new CareRecipientController();