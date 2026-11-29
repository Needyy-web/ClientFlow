export type User = {
    id: number,
    name: string,
    role: "Owner" | "Admin" | "Employee",
    email: string,
};
