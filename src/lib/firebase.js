"use client";

import { initializeApp, getApps, getApp } from "firebase/app";
import {
  getFirestore,
  collection,
  doc,
  getDocs,
  setDoc,
  updateDoc,
  deleteDoc,
  getDocFromServer,
} from "firebase/firestore";

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

// Gracefully determine if Firebase credentials are present
const isConfigured = Boolean(
  firebaseConfig.apiKey &&
  firebaseConfig.projectId &&
  typeof firebaseConfig.apiKey === "string" &&
  firebaseConfig.apiKey.trim().length > 0
);

let app = null;
let db = null;

if (isConfigured) {
  try {
    app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
    db = getFirestore(app);
  } catch (err) {
    console.warn("Firebase initialization warning (falling back to offline mode):", err.message || err);
    app = null;
    db = null;
  }
}

/**
 * Returns true if Firebase is configured and initialized.
 */
export function isFirebaseAvailable() {
  return Boolean(db);
}

// ── Projects CRUD ──

export async function fetchProjects() {
  if (!db) {
    // Offline or credentials unconfigured: return empty project list gracefully
    return [];
  }
  try {
    const snapshot = await getDocs(collection(db, "projects"));
    return snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
  } catch (e) {
    console.warn("Firebase fetchProjects warning (running in offline fallback mode):", e.message || e);
    return [];
  }
}

export async function addProject(project) {
  if (!db) {
    throw new Error("Database unavailable. Firebase credentials are not configured in your environment.");
  }
  try {
    // Sanitize project name for Firestore document ID (slashes are not allowed in IDs)
    const docId = (project?.name || "project").replace(/\//g, "-");
    await setDoc(doc(db, "projects", docId), {
      name: project.name || "Untitled",
      description: project.description || "",
      language: project.language || "Unknown",
      stargazers_count: parseInt(project.stars) || 0,
      html_url: project.url || "",
      startTime: project.startTime || "",
      endTime: project.endTime || "Ongoing",
      localTag: project.tag || "local",
      isLocal: true,
      private: false,
      createdAt: new Date().toISOString(),
    });
    return docId;
  } catch (e) {
    console.error("Firebase addProject error:", e);
    throw new Error(e.message || "Failed to add project. You may be offline.");
  }
}

export async function updateProject(docId, updates) {
  if (!db) {
    throw new Error("Database unavailable. Firebase credentials are not configured in your environment.");
  }
  try {
    await updateDoc(doc(db, "projects", docId), updates);
  } catch (e) {
    console.error("Firebase updateProject error:", e);
    throw new Error(e.message || "Failed to update project. You may be offline.");
  }
}

export async function deleteProject(docId) {
  if (!db) {
    throw new Error("Database unavailable. Firebase credentials are not configured in your environment.");
  }
  try {
    await deleteDoc(doc(db, "projects", docId));
  } catch (e) {
    console.error("Firebase deleteProject error:", e);
    throw new Error(e.message || "Failed to delete project. You may be offline.");
  }
}

// ── Admin Password Hash ──

const ADMIN_DOC = "admin-config";

export async function getAdminHash() {
  if (!db) {
    throw new Error("Firebase credentials are not configured in this environment.");
  }
  try {
    const snap = await getDocFromServer(doc(db, "config", ADMIN_DOC));
    if (snap.exists()) {
      return snap.data().passwordHash || null;
    }
    return null;
  } catch (e) {
    console.warn("Firebase getAdminHash error:", e.message || e);
    throw new Error("Failed to reach database. You may be offline.");
  }
}

export async function setAdminHash(hash) {
  if (!db) {
    throw new Error("Database unavailable. Firebase credentials are not configured in your environment.");
  }
  try {
    await setDoc(doc(db, "config", ADMIN_DOC), { passwordHash: hash }, { merge: true });
  } catch (e) {
    console.error("Firebase setAdminHash error:", e);
    throw new Error(e.message || "Failed to set admin password. You may be offline.");
  }
}
