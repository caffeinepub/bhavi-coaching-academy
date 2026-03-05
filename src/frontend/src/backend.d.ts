import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Enquiry {
    id: bigint;
    name: string;
    email: string;
    message: string;
    timestamp: bigint;
    phone: string;
    course: string;
}
export interface Course {
    duration: string;
    name: string;
    description: string;
    eligibility: string;
}
export interface backendInterface {
    getAllEnquiries(): Promise<Array<Enquiry>>;
    getCourses(): Promise<Array<Course>>;
    submitEnquiry(name: string, email: string, phone: string, course: string, message: string): Promise<bigint>;
}
