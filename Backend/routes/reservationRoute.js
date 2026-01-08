import express from "express";
import sendReservation from "../controller/reservation.js";

const router = express.Router();

router.post("/send", sendReservation);

export default router;

// import express from "express";
// import sendReservation from "../controller/reservation.js";

// const router = express.Router();

// // FINAL URL → /api/v1/reservation/send
// router.post("/send", sendReservation);

// export default router;
