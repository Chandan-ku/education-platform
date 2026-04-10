export interface RegisterRequest {
  email: string;
  password: string;
  fullName: string;
  role: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface AuthResponse {
  id: number;
  email: string;
  fullName: string;
  role: 'STUDENT' | 'COLLEGE' | 'ADMIN';
  token?: string;
}

export interface User {
  id: number;
  fullName: string;
  email: string;
  password?: string;
  role: 'STUDENT' | 'COLLEGE' | 'ADMIN';
  phone?: string;
}

export interface StudentRequestDTO {
  enrollmentNumber: string;
  userId: number;
  collegeId: number;
  course: string;
  semester: number;
  attendancePercentage: number;
  feesPaid: boolean;
}

export interface StudentResponseDTO {
  id: number;
  enrollmentNumber: string;
  course: string;
  semester: number;
  attendancePercentage: number;
  feesPaid: boolean;
}

export interface College {
  id: number;
  collegeName: string;
  email: string;
  phone?: string;
  address?: string;
  city?: string;
  state?: string;
  approved: boolean;
  user?: User;
}

export interface Student extends StudentResponseDTO {
  user?: User;
  college?: College;
}

export interface StudentDashboardResponse {
  studentId: number;
  studentName: string;
  collegeName: string;
  courseName: string;
  currentSemester: string;
  cgpa: number;
  resultStatus: string;
  totalFee: number;
  paidFee: number;
  dueFee: number;
}

export interface AdminStudentDTO {
  id: number;
  enrollmentNumber: string;
  studentName: string;
  collegeName: string;
  collegeId: number;
  course: string;
  semester: number;
  attendancePercentage: number;
  feesPaid: boolean;
  email: string;
  phone?: string;
}

export interface StudentUpdateDTO {
  course?: string;
  semester?: number;
  attendancePercentage?: number;
  feesPaid?: boolean;
}

export interface CollegeApprovalDTO {
  collegeId: number;
  collegeName: string;
  email: string;
  phone?: string;
  address?: string;
  city?: string;
  state?: string;
  approved: boolean;
}

export interface Course {
  id: number;
  title: string;
  description?: string;
  price?: number;
  jobGuaranteed?: boolean;
  durationInWeeks?: number;
}

export type CourseDTO = Course;

export interface EnrollmentRequest {
  studentId: number;
  courseId: number;
}

export interface EnrollmentResponse {
  enrollmentId?: number;
  studentId: number;
  courseId: number;
  enrollmentDate?: string;
  status?: string;
}

export interface DropCourseRequest {
  studentId: number;
  courseId: number;
}

export interface StudentCourse {
  id: number;
  student?: Student;
  course?: Course;
  enrollmentDate?: string;
  status: 'ACTIVE' | 'COMPLETED' | 'DROPPED';
}

export interface EnrollmentManagementDTO {
  enrollmentId: number;
  studentId: number;
  enrollmentNumber: string;
  studentName: string;
  courseId: number;
  courseTitle: string;
  status: 'ACTIVE' | 'COMPLETED' | 'DROPPED';
  enrollmentDate: string;
}

export interface AssignFeeRequest {
  studentId: number;
  totalFee: number;
  academicYear: string;
}

export interface PaymentRequest {
  studentId: number;
  amount: number;
  paymentMode: string;
}

export interface Fee {
  id: number;
  student?: Student;
  totalFee: number;
  academicYear: string;
}

export interface Payment {
  id: number;
  student?: Student;
  amount: number;
  paymentMode: string;
  paymentDate?: string;
}

export interface FeeStatusResponse {
  studentId: number;
  totalFee: number;
  paidFee: number;
  dueFee: number;
  status?: string;
}

export interface Marks {
  id: number;
  student?: Student;
  course?: Course;
  semester: number;
  score: number;
}

export interface Result {
  id: number;
  student?: Student;
  semester: number;
  cgpa: number;
  status: string;
  publishedDate?: string;
}

export interface Semester {
  id: number;
  semesterNumber: number;
  course?: Course;
  startDate?: string;
  endDate?: string;
}

export interface Exam {
  id: number;
  course?: Course;
  semester?: Semester;
  examDate: string;
  examType: string;
}

export interface AdminReportResponse {
  totalColleges: number;
  totalUsers: number;
  totalCourses: number;
  totalStudents: number;
  totalPayments: number;
}

export interface ErrorResponse {
  error?: string;
  message?: string;
  status?: number;
}

export interface ApiResponse<T = unknown> {
  data?: T;
  error?: ErrorResponse;
  status: number;
}
