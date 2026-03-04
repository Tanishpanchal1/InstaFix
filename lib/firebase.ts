
import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_STORAGE_BUCKET",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const db = getFirestore(app);
const auth = getAuth(app);

export { app, db, auth };

// Define collection types based on the previous database schema

export interface BookingStatusLog {
    booking_id?: string | null;
    id: string;
    status: "pending" | "assigned" | "in_progress" | "completed" | "cancelled";
    timestamp?: string | null;
}

export interface Booking {
    booking_time?: string | null;
    created_at?: string | null;
    customer_id: string;
    id: string;
    location_address?: string | null;
    location_lat: number;
    location_lng: number;
    price: number;
    scheduled_time?: string | null;
    service_id: string;
    status?: "pending" | "assigned" | "in_progress" | "completed" | "cancelled" | null;
    worker_id?: string | null;
}

export interface CustomerProfile {
    default_address?: string | null;
    latitude?: number | null;
    longitude?: number | null;
    user_id: string;
}

export interface Payment {
    amount: number;
    booking_id?: string | null;
    created_at?: string | null;
    id: string;
    payment_method?: string | null;
    payment_status: string;
}

export interface Profile {
    created_at?: string | null;
    email?: string | null;
    id: string;
    name?: string | null;
    phone?: string | null;
    role?: "customer" | "worker" | "admin" | null;
}

export interface Rating {
    booking_id?: string | null;
    created_at?: string | null;
    id: string;
    rating?: number | null;
    review?: string | null;
}

export interface Service {
    base_price: number;
    category: string;
    created_at?: string | null;
    estimated_duration: number;
    id: string;
    name: string;
}

export interface WorkerProfile {
    completed_jobs?: number | null;
    current_lat?: number | null;
    current_lng?: number | null;
    current_status?: "available" | "busy" | "offline" | null;
    rating?: number | null;
    service_categories?: string[] | null;
    user_id: string;
    verification_status?: boolean | null;
    zone_id?: string | null;
}

export interface Zone {
    center_lat: number;
    center_lng: number;
    city: string;
    created_at?: string | null;
    id: string;
    name: string;
    radius_km: number;
}
