import 'bootstrap/dist/css/bootstrap.min.css';
import axios from "axios";
import { useEffect, useState } from "react";

function App() {
  // State to store fetched prescription data
  const [result, setResult] = useState([]);
  // State for user messages (success/error)
  const [message, setMessage] = useState(null);
  
  // States for form inputs (Prescription fields)
  const [patientName, setPatientName] = useState("");
  const [drugName, setDrugName] = useState("");
  const [dosage, setDosage] = useState("");

  // Load all prescriptions on component mount
  useEffect(() => {
    loadPrescriptions();
  }, []);

  // Function to fetch all prescriptions from the server
  const loadPrescriptions = () => {
    // Calls the GET API on the Node.js server
    axios.get("http://localhost:7000/api/viewAll") 
      .then((res) => setResult(res.data))
      .catch((err) => console.log(err));
  };

  // Function to add a new prescription (POST API)
  const addPrescription = (event) => {
    event.preventDefault();
    // Calls the POST API on the Node.js server
    axios.post("http://localhost:7000/api/addNew", { 
      patientName: patientName,
      drugName: drugName,
      dosage: dosage
    })
    .then((res) => {
      setMessage(res.data.status);
      loadPrescriptions(); // Refresh the table
      // Clear form fields
      setPatientName('');
      setDrugName('');
      setDosage('');
    });
  };

  // Function to delete a prescription by its MongoDB ID
  const deletePrescription = (id) => {
    // Calls the POST API on the Node.js server
    axios.post("http://localhost:7000/api/deleteUser", { id })
      .then((res) => {
        setMessage(res.data.status);
        loadPrescriptions(); // Refresh the table
      })
      .catch((err) => console.log(err));
  };

  return (
    <div className="container p-3 mt-4">
      <div className="p-3 card bg-light text-center w-75 mx-auto">
        <h1 className="mb-4">Healthcare Prescription and Pharmacy App</h1>
        <hr />
        <h3>Add New Prescription</h3>
        <div className="p-5">
          <form onSubmit={addPrescription}>
            {/* Input for Patient Name */}
            <input
              placeholder="Patient Name"
              value={patientName}
              className="form-control mb-3"
              required
              onChange={(e) => setPatientName(e.target.value)}
            />
            {/* Input for Drug Name */}
            <input
              placeholder="Drug Name"
              value={drugName}
              className="form-control mb-3"
              required
              onChange={(e) => setDrugName(e.target.value)}
            />
            {/* Input for Dosage */}
            <input
              placeholder="Dosage (e.g., 5mg, 1 tablet)"
              value={dosage}
              className="form-control mb-3"
              required
              onChange={(e) => setDosage(e.target.value)}
            />
            <button className="btn btn-primary btn-lg">Add Prescription</button>
          </form>
          <div className="text-success mt-4 fs-4">
            {message && <span>{message}</span>}
          </div>
          <div className="mt-5">
            <h3 className="mb-3">View All Prescriptions</h3>
            <table className="table table-bordered table-stripped">
              <thead>
                <tr className="bg-light">
                  <th>ID</th>
                  <th>Patient Name</th>
                  <th>Drug Name</th>
                  <th>Dosage</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {!result || result.length === 0 ? (
                  <tr>
                    <td colSpan="5" align="center">
                      No Prescriptions Yet
                    </td>
                  </tr>
                ) : (
                  result.map((prescription, index) => (
                    <tr key={index}>
                      <td>{index + 1}</td>
                      <td>{prescription.patientName}</td>
                      <td>{prescription.drugName}</td>
                      <td>{prescription.dosage}</td>
                      <td>
                        <button
                          className="btn btn-danger"
                          onClick={() => deletePrescription(prescription._id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
        <hr />
      </div>
    </div>
  );
}

export default App;