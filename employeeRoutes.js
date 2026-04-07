const express = require('express');
const router = express.Router();

// Array of employee objects
let employees = [];

// CREATE employee (POST)
router.post('/', (req, res) => {

    const employee = {
        Employee_id: req.body.Employee_id,
        Employee_name: req.body.Employee_name,
        Employee_dob: req.body.Employee_dob,
        Employee_address: req.body.Employee_address,
        Employee_qualification: req.body.Employee_qualification,
        Employee_salary: req.body.Employee_salary,
        Employee_joining_date: req.body.Employee_joining_date
    };

    employees.push(employee);

    res.status(201).json({
        message: "Employee added successfully",
        data: employee
    });
});

// READ all employees (GET)
router.get('/', (req, res) => {
    res.json(employees);
});

// UPDATE employee (PUT)
router.put('/:id', (req, res) => {

    const id = req.params.id;

    const employee = employees.find(emp => emp.Employee_id == id);

    if (!employee) {
        return res.status(404).json({ message: "Employee not found" });
    }

    Object.assign(employee, req.body);

    res.json({
        message: "Employee updated",
        data: employee
    });
});

// DELETE employee
router.delete('/:id', (req, res) => {

    const id = req.params.id;

    employees = employees.filter(emp => emp.Employee_id != id);

    res.json({
        message: "Employee deleted successfully"
    });
});

module.exports = router;