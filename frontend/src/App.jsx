  import React, { useEffect, useState } from "react";
  import axios from "axios";
  import "./App.css";

  const API = "http://localhost:3000";

  function App() {
    const [employees, setEmployees] = useState([]);
    const [form, setForm] = useState({
      id: "",
      name: "",
      salary: "",
      number: "",
    });

    async function GetData() {
      try {
        const res = await axios.get(`${API}/employees`);
        setEmployees(res.data || []);
      } catch (err) {
        console.error("GetData error:", err);
        alert("Failed to fetch employees");
      }
    }

    async function AddEmployee(e) {
      e.preventDefault();
      try {
        const { name, salary, number } = form;
        await axios.post(`${API}/postemployees`, { name, salary, number });
        setForm({ id: "", name: "", salary: "", number: "" });
        await GetData();
        alert("Employee added successfully");
      } catch (err) {
        console.error("AddEmployee error:", err);
        alert("Failed to add employee");
      }
    }

    async function UpdateEmployee(e) {
      e.preventDefault();
      try {
        const { id, name, salary, number } = form;
        if (id) 
        await axios.put(`${API}/employees/${id}`, { name, salary, number });
        setForm({ id: "", name: "", salary: "", number: "" });
        await GetData();
        alert("Employee updated successfully");
      } catch (err) {
        console.error("UpdateEmployee error:", err);
        alert("Failed to update employee");
      }

    }

    async function DeleteEmployee(id) {
      try {
        if (!window.confirm("Delete this employee?")) return;
        await axios.delete(`${API}/employees/${id}`);
        await GetData();
        alert("Employee deleted successfully");
      } catch (err) {
        console.error("DeleteEmployee error:", err);
        alert("Failed to delete employee");
      }
    }

    useEffect(() => {
      GetData();
    }, []);

    return (
      <div className="app">
        <h2 className="heading">Employee Management</h2>

        <form className="form" onSubmit={AddEmployee}>
          <h3>Add Employee</h3>
          <input className="name"
            placeholder="Name"
            value={form.name}
            onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
          />
          <input className="salary"
            placeholder="Salary"
            value={form.salary}
            onChange={(e) => setForm((f) => ({ ...f, salary: e.target.value }))}
          />
          <input className="num"
            placeholder="Number"
            value={form.number}
            onChange={(e) => setForm((f) => ({ ...f, number: e.target.value }))}
          /><br></br><br></br>
          <button className="add" type="submit">Add Employee</button>
        </form><br></br><br></br>
        <form className="form" onSubmit={UpdateEmployee}>
          <h3>Update</h3>
          <input className="name"
            placeholder="New Name"
            value={form.name}
            onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
          />
          <input className="salary"
            placeholder="New Salary"
            value={form.salary}
            onChange={(e) => setForm((f) => ({ ...f, salary: e.target.value }))}
          />
          <input className="num"
            placeholder="New Number"
            value={form.number}
            onChange={(e) => setForm((f) => ({ ...f, number: e.target.value }))}
          /><br></br><br></br>
          <button className="add" type="submit">Update Employee</button>
        </form> 

        <section className="list">
          <h3>All Employees</h3>
          {employees.length === 0 ? (
            <p>No employees found</p>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Salary</th>
                  <th>Number</th>
                </tr>
              </thead>
              <tbody>
                {employees.map((emp) => (
                  <tr key={emp.id}>
                    <td>{emp.id}</td>
                    <td>{emp.name}</td>
                    <td>{emp.salary}</td>
                    <td>{emp.number}</td>
                    <td>
                      <button
                        onClick={() =>
                          setForm({
                            id: emp.id,
                            name: emp.name,
                            salary: emp.salary,
                            number: emp.number,
                          })
                        }
                      >
                        Edit
                      </button>
                      <button onClick={() => DeleteEmployee(emp.id)}>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </section>
      </div>
    );
  }

  export default App;
