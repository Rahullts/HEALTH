// Import Modules
const express = require("express");
const cors = require("cors");
const mongoose = require('mongoose');
const app = express();

// Middlewares
app.use(cors()); // Allows cross-origin requests [cite: 131]
app.use(express.json()); // Parses incoming JSON data [cite: 381]

// 1. Connect to MongoDB (using your 'healthcare' database)
mongoose.connect("mongodb://127.0.0.1:27017/healthcare") // Adapted from 'college' [cite: 370]
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log("MongoDB connection error:", err));

// 2. Define Schema and Model for Prescriptions
const prescriptionSchema = new mongoose.Schema({
  patientName: { type: String, required: true }, 
  drugName: { type: String, required: true },
  dosage: { type: String, required: true },
  // _id is automatically created by MongoDB
});

// 'Prescription' is the model name, 'prescriptions' is the actual collection name in MongoDB [cite: 379]
const Prescription = mongoose.model("Prescription", prescriptionSchema, 'prescriptions'); 

// 3. API to view all prescriptions (Read/Fetch) [cite: 384]
app.get("/api/viewAll", async (req, res) => {
  const prescriptions = await Prescription.find();
  res.send(prescriptions);
});

// 4. API to add a new prescription (Create/Insert) [cite: 385]
app.post("/api/addNew", async (req, res) => {
  try{
    // Extract data from the request body
    const { patientName, drugName, dosage } = req.body;
    
    // Create new prescription document
    const newPrescription = new Prescription({ patientName, drugName, dosage });
    await newPrescription.save();
    
    res.json({status: "Prescription Saved Successfully"});
  } catch(err) {
    // Handle errors (like validation failure)
    res.json({status: err.message});
  }
});

// 5. API to delete a prescription using ID (Delete) [cite: 386]
app.post("/api/deleteUser", async (req, res) => {
  const { id } = req.body;
  try {
    // Find the record by its unique ID and delete it
    await Prescription.findByIdAndDelete(id);
    res.json({ status: "Prescription deleted successfully" });
  } catch (err) {
    res.json({ status: "Error deleting prescription" });
  }
});

// 6. Start the server
const PORT = 7000; // Server port used in the document [cite: 387]
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});