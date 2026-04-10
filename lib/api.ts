export const API_BASE =
  process.env.NEXT_PUBLIC_API_BASE ?? "http://localhost:8080/api";

export interface Student {
  id: number;
  name: string;
  email: string;
  program: string;
  semester: number;
  avatar?: string;
}

export interface Course {
  id: number;
  code: string;
  title: string;
  credits: number;
  faculty?: string;
  schedule?: string;
}

export interface College {
  id: number;
  name: string;
  location?: string;
  status?: string;
}

export interface User {
  id: number;
  username: string;
  email: string;
  role?: string;
}

export interface Exam {
  id: number;
  course?: string;
  courseCode?: string;
  date?: string;
  slot?: string;
  hall?: string;
  semesterId?: number;
}

export interface Fee {
  id: number;
  studentId: number;
  amount: number;
  status?: string;
  dueDate?: string;
}

export interface Semester {
  id: number;
  label: string;
}

export interface Mark {
  subject: string;
  score: number;
  max: number;
}

export type Marks = Mark;

export interface Result {
  semester: string;
  gpa: number;
  status: "Pass" | "Fail" | "Ongoing";
}

export interface FeePayload {
  studentId: number;
  amount: number;
  method: string;
}

async function apiGet<T>(path: string): Promise<T> {
  let res: Response;

  try {
    res = await fetch(`${API_BASE}${path}`, {
      headers: { "Content-Type": "application/json" },
      cache: "no-store",
      mode: "cors",
    });
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "Network request failed";
    throw new Error(`Failed to reach API: ${message}`);
  }

  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

async function apiPost<T>(path: string, body: unknown): Promise<T> {
  let res: Response;

  try {
    res = await fetch(`${API_BASE}${path}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      cache: "no-store",
      mode: "cors",
      body: JSON.stringify(body),
    });
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "Network request failed";
    throw new Error(`Failed to reach API: ${message}`);
  }

  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

// ---------- Auth ----------

export interface RegisterPayload {
  username: string;
  email: string;
  password: string;
}

export interface LoginPayload {
  usernameOrEmail: string;
  password: string;
}

export interface AuthResponse {
  id?: number;
  userId?: number;
  studentId?: number;
  email?: string;
  fullName?: string;
  role?: string;
  roles?: string[] | Array<{ authority?: string; role?: string }>;
  authorities?: string[] | Array<{ authority?: string; role?: string }>;
  token?: string;
  accessToken?: string;
  jwtToken?: string;
  username?: string;
  message?: string;
}

function extractToken(auth: AuthResponse): string | null {
  const candidates = [auth.token, auth.accessToken, auth.jwtToken];
  for (const candidate of candidates) {
    if (typeof candidate === "string" && candidate.trim().length > 0) {
      return candidate.trim();
    }
  }
  return null;
}

function normalizeRoleValue(value: string): string {
  return value.trim().toUpperCase().replace(/^ROLE_/, "");
}

function extractRole(auth: AuthResponse): string | null {
  if (typeof auth.role === "string" && auth.role.trim().length > 0) {
    return normalizeRoleValue(auth.role);
  }

  const authorities = auth.roles ?? auth.authorities;
  if (Array.isArray(authorities)) {
    for (const entry of authorities) {
      if (typeof entry === "string" && entry.trim().length > 0) {
        return normalizeRoleValue(entry);
      }
      if (entry && typeof entry === "object") {
        const authority = "authority" in entry ? entry.authority : undefined;
        const role = "role" in entry ? entry.role : undefined;
        if (typeof authority === "string" && authority.trim().length > 0) {
          return normalizeRoleValue(authority);
        }
        if (typeof role === "string" && role.trim().length > 0) {
          return normalizeRoleValue(role);
        }
      }
    }
  }

  return null;
}

export async function registerUser(payload: RegisterPayload): Promise<AuthResponse> {
  return apiPost<AuthResponse>("/auth/register", payload);
}

export async function loginUser(payload: LoginPayload): Promise<AuthResponse> {
  const res = await apiPost<AuthResponse>("/auth/login", payload);

  const resolvedUserId = res.userId ?? res.id;
  const resolvedStudentId = res.studentId ?? res.id;
  const resolvedToken = extractToken(res);
  const resolvedRole = extractRole(res);

  if (resolvedStudentId !== undefined) {
    localStorage.setItem("studentId", String(resolvedStudentId));
  }
  if (resolvedUserId !== undefined) {
    localStorage.setItem("userId", String(resolvedUserId));
  }
  if (resolvedToken) {
    localStorage.setItem("token", resolvedToken);
  }
  if (resolvedRole) {
    localStorage.setItem("role", resolvedRole);
  }
  if (res.username) {
    localStorage.setItem("username", res.username);
  }

  return res;
}

export function getStudentId(): string | null {
  if (typeof window !== "undefined") {
    return localStorage.getItem("studentId");
  }
  return null;
}

export function logout() {
  if (typeof window !== "undefined") {
    localStorage.removeItem("token");
    localStorage.removeItem("userId");
    localStorage.removeItem("studentId");
    localStorage.removeItem("username");
    localStorage.removeItem("role");
  }
}

export const fetchAllColleges = () => apiGet<College[]>("/colleges");

export const fetchAllUsers = () => apiGet<User[]>("/users");

export const fetchAllCourses = () => apiGet<Course[]>("/courses");

export const fetchAllStudents = () => apiGet<Student[]>("/students");

export const fetchAllExams = () => apiGet<Exam[]>("/exams");

export const fetchAllFees = () => apiGet<Fee[]>("/fees");

export async function fetchCourses(): Promise<Course[]> {
  return apiGet<Course[]>("/courses");
}

export async function fetchStudent(id: number): Promise<Student | null> {
  if (!id) return null;
  return apiGet<Student>(`/students/${id}`);
}

export async function fetchSemesters(studentId: number): Promise<Semester[]> {
  return apiGet<Semester[]>(`/semesters/student/${studentId}`);
}

export async function fetchMarks(studentId: number, semester: number): Promise<Mark[]> {
  return apiGet<Mark[]>(`/marks/${studentId}/${semester}`);
}

export async function fetchResults(studentId: number): Promise<Result[]> {
  return apiGet<Result[]>(`/results/student/${studentId}`);
}

export async function submitFee(payload: FeePayload) {
  return apiPost<{ status: string }>("/fees/pay", payload);
}
