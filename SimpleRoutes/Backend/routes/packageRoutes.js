import express from "express";
import Package from "../models/Package.js";

const router = express.Router();


// ------------------------------------
// CREATE PACKAGE
// ------------------------------------
router.post("/create", async (req, res) => {

  try {

    const {
      trackingId,
      customerName,
      phoneNumber,
      address,
      latitude,
      longitude,
      assignedTo,
      paymentMode,
      priority,
      otp
    } = req.body;

    const newPackage = await Package.create({

      trackingId,
      customerName,
      phoneNumber,
      address,
      latitude,
      longitude,
      assignedTo,

      paymentMode:
        paymentMode || "COD",

      priority:
        priority || false,

      otp:
        otp || "1234"

    });

    res.json({

      success: true,
      message: "Package created successfully",
      package: newPackage

    });

  } catch (error) {

    res.status(500).json({

      success: false,
      message: error.message

    });

  }

});


// ------------------------------------
// GET ALL PACKAGES
// ------------------------------------
router.get("/all", async (req, res) => {

  try {

    const packages = await Package.find();

    res.json({

      success: true,
      count: packages.length,
      packages

    });

  } catch (error) {

    res.status(500).json({

      success: false,
      message: error.message

    });

  }

});


// ------------------------------------
// GET PACKAGES BY RIDER
// ------------------------------------
router.get("/rider/:assignedTo", async (req, res) => {

  try {

    let packages = await Package.find({

      assignedTo:
        req.params.assignedTo

    });

    // PRIORITY FIRST
    packages.sort((a, b) => {

      if (a.priority && !b.priority) {
        return -1;
      }

      if (!a.priority && b.priority) {
        return 1;
      }

      return 0;

    });

    res.json({

      success: true,
      count: packages.length,
      packages

    });

  } catch (error) {

    res.status(500).json({

      success: false,
      message: error.message

    });

  }

});


// ------------------------------------
// ROUTE SEQUENCING
// ------------------------------------
router.get("/route/:assignedTo", async (req, res) => {

  try {

    const packages = await Package.find({

      assignedTo:
        req.params.assignedTo,

      status: "Pending"

    });

    // SIMPLE MVP SORT
    packages.sort((a, b) => {

      if (a.priority && !b.priority) {
        return -1;
      }

      if (!a.priority && b.priority) {
        return 1;
      }

      return a.latitude - b.latitude;

    });

    res.json({

      success: true,
      count: packages.length,
      route: packages

    });

  } catch (error) {

    res.status(500).json({

      success: false,
      message: error.message

    });

  }

});


// ------------------------------------
// MARK AS DELIVERED
// ------------------------------------
router.put("/deliver/:id", async (req, res) => {

  try {

    const updatedPackage =
      await Package.findByIdAndUpdate(

        req.params.id,

        {
          status: "Delivered"
        },

        {
          new: true
        }

      );

    res.json({

      success: true,
      message: "Package delivered successfully",
      package: updatedPackage

    });

  } catch (error) {

    res.status(500).json({

      success: false,
      message: error.message

    });

  }

});


// ------------------------------------
// RESET ALL PACKAGES
// ------------------------------------
router.put("/reset", async (req, res) => {

  try {

    await Package.updateMany(

      {},

      {
        status: "Pending"
      }

    );

    res.json({

      success: true,
      message: "All packages reset"

    });

  } catch (error) {

    res.status(500).json({

      success: false,
      message: error.message

    });

  }

});


// ------------------------------------
// ADD DEMO DATA
// ------------------------------------
router.post("/seed-demo", async (req, res) => {

  try {

    await Package.deleteMany({});

    const demoPackages = [

      {
        trackingId: "EVR101",
        customerName: "Rahul Sharma",
        phoneNumber: "9876543210",
        address: "Andheri East Mumbai",
        latitude: 19.1136,
        longitude: 72.8697,
        assignedTo: "Rider001",
        status: "Pending",
        paymentMode: "COD",
        priority: true
      },

      {
        trackingId: "EVR102",
        customerName: "Priya Mehta",
        phoneNumber: "9988776655",
        address: "Bandra West Mumbai",
        latitude: 19.0596,
        longitude: 72.8295,
        assignedTo: "Rider001",
        status: "Pending",
        paymentMode: "Prepaid",
        priority: false
      },

      {
        trackingId: "EVR103",
        customerName: "Aman Khan",
        phoneNumber: "9123456780",
        address: "Powai Mumbai",
        latitude: 19.1176,
        longitude: 72.9060,
        assignedTo: "Rider001",
        status: "Pending",
        paymentMode: "COD",
        priority: true
      }

    ];

    await Package.insertMany(
      demoPackages
    );

    res.json({

      success: true,
      message: "Demo packages added"

    });

  } catch (error) {

    res.status(500).json({

      success: false,
      message: error.message

    });

  }

});

// DEMO PACKAGES
router.get("/seed-demo", async(req,res)=>{

try{

await Package.deleteMany({});

await Package.insertMany([

{
trackingId:"EV001",
customerName:"Rahul Sharma",
phoneNumber:"9876543210",
address:"Andheri East Mumbai",
latitude:19.1136,
longitude:72.8697,
assignedTo:"Rider001",
paymentMode:"COD"
},

{
trackingId:"EV002",
customerName:"Aman Khan",
phoneNumber:"9988776655",
address:"Powai Mumbai",
latitude:19.1197,
longitude:72.9050,
assignedTo:"Rider001",
paymentMode:"PREPAID"
},

{
trackingId:"EV003",
customerName:"Priya Verma",
phoneNumber:"9090909090",
address:"Bandra West Mumbai",
latitude:19.0596,
longitude:72.8295,
assignedTo:"Rider001",
paymentMode:"COD"
}

]);

res.json({

success:true,
message:"Demo packages inserted"

});

}catch(error){

res.status(500).json({

success:false,
message:error.message

});

}

});
export default router;