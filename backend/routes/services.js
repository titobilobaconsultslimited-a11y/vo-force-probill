// Services Routes
const express = require("express");
const router = express.Router({ mergeParams: true });
const { authenticateToken, verifyCompanyOwner } = require("../middleware/authMiddleware");
const {
  getServices,
  getService,
  createService,
  updateService,
  deleteService,
} = require("../controllers/serviceController");

// Apply authentication to all routes
router.use(authenticateToken);
router.use(verifyCompanyOwner);

router.get("/", getServices);
router.post("/", createService);
router.get("/:serviceId", getService);
router.put("/:serviceId", updateService);
router.delete("/:serviceId", deleteService);

module.exports = router;
