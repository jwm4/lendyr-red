/**
 * Mock Customer Data
 *
 * This file contains demo customer data for the Lendyr Red banking application.
 *
 * SECURITY WARNING: This is a DEMO ONLY. Passwords are stored in plain text.
 * NEVER use this pattern in production - always hash and salt passwords!
 */

export const mockCustomers = [
  {
    id: 'cust-001',
    username: 'demo',
    password: 'lendyr+red1',
    firstName: 'Alex',
    lastName: 'Johnson',
    email: 'alex.johnson@example.com',
  },
  {
    id: 'cust-002',
    username: 'sarah',
    password: 'test456',
    firstName: 'Sarah',
    lastName: 'Martinez',
    email: 'sarah.m@example.com',
  },
];

export default mockCustomers;
