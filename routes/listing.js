const express = require("express");
const router =express.Router();
const wrapAsync=require("../utils/wrapAsync.js");
const Listing = require("../models/listing.js");
const { isLoggedIn,isOwner,validateListing } = require("../middleware.js");

const listingController=require("../controllers/listings.js");
const multer =require('multer');
const {storage}=require("../cloudConfig.js");
// const upload =multer({dest:'uploads/'});
const upload =multer({storage});

router
  .route("/")
  .get(wrapAsync(listingController.index))
  .post(
    isLoggedIn,
    upload.single("listing[image]"),
    validateListing,  
    wrapAsync(listingController.createListing)
  );
  // .post( upload.single('listing[image]'),(req,res)=>{
  //   res.send(req.file);
  // })


//New Route
router.get("/new", listingController.renderNewForm);

//Edit Route
router.get("/:id/edit", isLoggedIn, isOwner, wrapAsync(listingController.renderEditForm));

router
  .route("/:id")
  .get(wrapAsync(listingController.showListing))
  .put(
    isLoggedIn,
    isOwner,
    upload.single("listing[image]"),
    validateListing,
    wrapAsync( listingController.updateListing)
  )
  .delete(
    isLoggedIn,
    isOwner,
    wrapAsync(listingController.destroyListing)
  );




// //Index Route
// router.get("/", wrapAsync(listingController.index));

// //New Route
// router.get("/new", listingController.renderNewForm);

// //Show Route
// router.get("/:id", wrapAsync(listingController.showListing));

// //Create Route
// router.post("/",isLoggedIn,validateListing,  wrapAsync(listingController.createListing));


// // app.post("/listings",  wrapAsync(async (req, res,next) => {
// //   if(!req.body.listing){
// //     throw new ExpressError(400,"send valid data for listing");
// //   }
// //   const newListing = new Listing(req.body.listing);

// //   if(!newListing.title){
// //     throw new ExpressError(400,"title is missing");
// //   }

// //   if(!newListing.discription){
// //     throw new ExpressError(400,"discription is missing");
// //   }
// //   if(!newListing.location){
// //     throw new ExpressError(400,"location is missing");
// //   }
// //   await newListing.save();
// //   res.redirect("/listings");

// // }));

// //Edit Route
// router.get("/:id/edit", wrapAsync(listingController.renderEditForm));

// //Update Route
// router.put("/:id",
//   isLoggedIn,
//   isOwner,
//   validateListing,
//   wrapAsync( listingController.updateListing));

// //Delete Route
// router.delete("/:id",isLoggedIn,isOwner,wrapAsync(listingController.destroyListing));

module.exports =router;
