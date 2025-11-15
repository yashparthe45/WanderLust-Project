const express = require("express");
const router = express.Router({ mergeParams: true});
const wrapAsync = require("../utils/wrapAsync.js");
const Review = require("../models/reviews.js");
const Listing = require("../models/listing.js");
const {ValidateReview, isLoggedIn, isReviewAuthor} = require("../middleware.js")
const reviewController = require("../controllers/review.js");

//Reviews
//Post Route
router.post("/",isLoggedIn, ValidateReview, wrapAsync(reviewController.createReview));

//Delete Review Route

router.delete("/:reviewId",
  isLoggedIn,
  isReviewAuthor,
   wrapAsync(reviewController.destroyReview));

module.exports = router;