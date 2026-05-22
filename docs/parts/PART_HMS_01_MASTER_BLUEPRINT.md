# Part-HMS-01 — Master Blueprint

## 1. Objective

The objective of this part was to define the initial direction, scope, architecture, and development roadmap for the SmartCare Hospital Management System.

## 2. Project Decision

The project will be developed as an OPD-first Hospital/Clinic Management Software.

The first version will focus on:

1. Patient registration
2. Doctor management
3. Appointment
4. Consultation
5. Prescription
6. Billing
7. Payment
8. Basic reports

## 3. Technology Decision

The selected backend stack is:

- Node.js
- Express.js
- TypeScript
- PostgreSQL
- Prisma ORM

The planned frontend stack is:

- React
- TypeScript
- Tailwind CSS

## 4. Why PostgreSQL

PostgreSQL was selected because hospital software has many relational workflows:

- Patient to appointment
- Appointment to doctor
- Consultation to prescription
- Invoice to payment
- Admission to bed
- Lab order to lab report

PostgreSQL is suitable for structured, relational, report-friendly, and transaction-safe systems.

## 5. MVP Workflow

Initial workflow:

1. Receptionist registers patient
2. Receptionist creates appointment
3. Doctor checks patient
4. Doctor creates consultation and prescription
5. Cashier creates invoice
6. Patient makes payment
7. Invoice/prescription is printed

## 6. Initial Modules

The planned MVP modules are:

1. Auth
2. User
3. Department
4. Doctor
5. Patient
6. Appointment
7. Consultation
8. Prescription
9. Billing
10. Payment
11. Dashboard
12. Audit Log

## 7. Development Rule

Every part must include:

1. Code
2. Documentation
3. Changelog update
4. Verification command
5. Git command
6. Next part plan

## 8. Next Part

Next part:

Part-HMS-02 — Backend Project Setup
