import type { User } from "../common/models/User";

export const userList: User[] = [
    {
        id: 1,
        firstName: "Alice",
        lastName: "Johnson",
        email: "alice.johnson@example.com",
        status: "Active",
        details: "Administrator account"
    },
    {
        id: 2,
        firstName: "Bob",
        lastName: "Smith",
        email: "bob.smith@example.com",
        status: "Inactive"
    },
    {
        id: 3,
        firstName: "Carol",
        lastName: "Williams",
        email: "carol.williams@example.com",
        status: "Pending",
        details: "Awaiting email verification"
    },
    {
        id: 4,
        firstName: "David",
        lastName: "Brown",
        email: "david.brown@example.com",
        status: "Active"
    },
    {
        id: 5,
        firstName: "Eva",
        lastName: "Davis",
        email: "eva.davis@example.com",
        status: "Inactive",
        details: "Deactivated by admin"
    }
];
