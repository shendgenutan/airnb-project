const express = require("express");
// const router = express.Router();
const router = express.Router({ mergeParams: true });
const wrapasync = require("../utils/wrapasync.js");
const Listing = require("../models/listing.js");
const ExpressError = require("../utils/ExpressError.js");

const{listingSchema,reviewSchema} = require("../schema.js");
// const review = require("../models/review.js");
const Review = require("../models/review.js");
const { isLoggedIn } = require("../middleware.js");


const reviewController = require("../controller/reviews.js");

const validateReview =(req,res,next)  => {
    
    let {error} =reviewSchema.validate(req.body);
    // console.log(result);
    if(error) {
        let errMsg = error.details.map((el) => el.message).join(" , ");
        throw new ExpressError(400, errMsg);
    } else{
        next();
    }
};



router.post( "/",
    isLoggedIn,
    validateReview,
     wrapasync (reviewController.createReview));


// post review route

router.delete("/:reviewId",wrapasync (reviewController.destroyReview)
);


module.exports = router;