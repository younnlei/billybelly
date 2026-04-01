import express from "express";
import caregiversController from "../controllers/caregiversController";
import careRecipientsController from "../controllers/careRecipientsController";

const router = express.Router();


// Care Recipients findAll
router.get("/care-recipients", careRecipientsController.findAll);

// Caregivers findAll
router.get("/caregivers", caregiversController.findAll);


export default router;