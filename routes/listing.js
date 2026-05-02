const express = require("express");
const router = express.Router();
const wrapasync = require("../utils/wrapasync.js");
const Listing = require("../models/listing.js");
const { listingSchema } = require("../schema.js");
const ExpressError = require("../utils/ExpressError.js");
const {isLoggedIn, isowner} = require("../middleware.js")



const listingController = require("../controller/listing.js");
const multer  = require('multer');
const {storage} = require("../cloudConfig.js");
const upload = multer({ storage });




// ================= VALIDATION =================
const validateListing = (req, res, next) => {
  let { error } = listingSchema.validate(req.body);

  if (error) {
    let errMsg = error.details.map((el) => el.message).join(", ");
    throw new ExpressError(400, errMsg);
  } else {
    next();
  }
};


router
.route("/")
.get(

  wrapasync(listingController.index)
)

.post(
  isLoggedIn,
  validateListing,
  upload.single('listing[image]'),
  wrapasync(listingController.createListing)
);




router.get("/new",isLoggedIn,listingController.renderNewForm);

router.route("/:id")

.get(

  

  wrapasync(listingController.showListing)
)

.put(
  isLoggedIn,
  isowner,
  
  upload.single('listing[image]'),
  validateListing,
  wrapasync(listingController.updateListing)
)

.delete(
  isLoggedIn,
  isowner,
  wrapasync(listingController.destroyListing)
);




// ================= EDIT =================
// router.get(
//   "/:id/edit",
//   isLoggedIn,
//   isowner,
//   wrapasync(listingController.RouterrenderEditForm)
// );

router.get(
  "/:id/edit",
  isLoggedIn,
  isowner,
  wrapasync(listingController.renderEditForm)   // ✅ FIX
);


module.exports = router;