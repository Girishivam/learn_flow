import { supabase } from '@/lib/supabase';
import { User, Student, Batch, Teacher, Attendance, Test, TestResult, Fee } from '@/types';

// Users
export const getUsers = async (): Promise<User[]> => {
  const { data, error } = await supabase.from('users').select('*');
  if (error) {
    console.error('Error fetching users:', error);
    return [];
  }
  return data || [];
};

export const getUserById = async (id: string): Promise<User | null> => {
  const { data, error } = await supabase.from('users').select('*').eq('id', id).single();
  if (error) {
    console.error('Error fetching user:', error);
    return null;
  }
  return data || null;
};

export const createUser = async (user: User): Promise<User | null> => {
  const { data, error } = await supabase.from('users').insert([user]).select().single();
  if (error) {
    console.error('Error creating user:', error);
    return null;
  }
  return data || null;
};

// Students
export const getStudents = async (): Promise<Student[]> => {
  const { data, error } = await supabase.from('students').select('*');
  if (error) {
    console.error('Error fetching students:', error);
    return [];
  }
  return data || [];
};

export const createStudent = async (student: Student): Promise<Student | null> => {
  const { data, error } = await supabase.from('students').insert([student]).select().single();
  if (error) {
    console.error('Error creating student:', error);
    return null;
  }
  return data || null;
};

export const getStudentById = async (id: string): Promise<Student | null> => {
  const { data, error } = await supabase.from('students').select('*').eq('id', id).single();
  if (error) {
    console.error('Error fetching student:', error);
    return null;
  }
  return data || null;
};

export const getStudentsByParent = async (parentId: string): Promise<Student[]> => {
  const { data, error } = await supabase.from('students').select('*').eq('parentId', parentId);
  if (error) {
    console.error('Error fetching students by parent:', error);
    return [];
  }
  return data || [];
};

// Batches
export const getBatches = async (): Promise<Batch[]> => {
  const { data, error } = await supabase.from('batches').select('*');
  if (error) {
    console.error('Error fetching batches:', error);
    return [];
  }
  return data || [];
};

export const getBatchById = async (id: string): Promise<Batch | null> => {
  const { data, error } = await supabase.from('batches').select('*').eq('id', id).single();
  if (error) {
    console.error('Error fetching batch:', error);
    return null;
  }
  return data || null;
};

export const createBatch = async (batch: Batch): Promise<Batch | null> => {
  const { data, error } = await supabase.from('batches').insert([batch]).select().single();
  if (error) {
    console.error('Error creating batch:', error);
    return null;
  }
  return data || null;
};

// Teachers
export const getTeachers = async (): Promise<Teacher[]> => {
  const { data, error } = await supabase.from('teachers').select('*');
  if (error) {
    console.error('Error fetching teachers:', error);
    return [];
  }
  return data || [];
};

export const getTeacherById = async (id: string): Promise<Teacher | null> => {
  const { data, error } = await supabase.from('teachers').select('*').eq('id', id).single();
  if (error) {
    console.error('Error fetching teacher:', error);
    return null;
  }
  return data || null;
};

export const createTeacher = async (teacher: Teacher): Promise<Teacher | null> => {
  const { data, error } = await supabase.from('teachers').insert([teacher]).select().single();
  if (error) {
    console.error('Error creating teacher:', error);
    return null;
  }
  return data || null;
};

// Attendance
export const getAttendance = async (): Promise<Attendance[]> => {
  const { data, error } = await supabase.from('attendance').select('*');
  if (error) {
    console.error('Error fetching attendance:', error);
    return [];
  }
  return data || [];
};

export const getAttendanceByStudent = async (studentId: string): Promise<Attendance[]> => {
  const { data, error } = await supabase.from('attendance').select('*').eq('studentId', studentId);
  if (error) {
    console.error('Error fetching student attendance:', error);
    return [];
  }
  return data || [];
};

export const getAttendanceByBatch = async (batchId: string): Promise<Attendance[]> => {
  const { data, error } = await supabase.from('attendance').select('*').eq('batchId', batchId);
  if (error) {
    console.error('Error fetching batch attendance:', error);
    return [];
  }
  return data || [];
};

export const addAttendance = async (attendance: Omit<Attendance, 'id'>): Promise<Attendance | null> => {
  const { data, error } = await supabase.from('attendance').insert([attendance]).select().single();
  if (error) {
    console.error('Error adding attendance:', error);
    return null;
  }
  return data || null;
};

// Tests
export const getTests = async (): Promise<Test[]> => {
  const { data, error } = await supabase.from('tests').select('*');
  if (error) {
    console.error('Error fetching tests:', error);
    return [];
  }
  return data || [];
};

export const getTestById = async (id: string): Promise<Test | null> => {
  const { data, error } = await supabase.from('tests').select('*').eq('id', id).single();
  if (error) {
    console.error('Error fetching test:', error);
    return null;
  }
  return data || null;
};

export const getTestsByBatch = async (batchId: string): Promise<Test[]> => {
  const { data, error } = await supabase.from('tests').select('*').eq('batchId', batchId);
  if (error) {
    console.error('Error fetching batch tests:', error);
    return [];
  }
  return data || [];
};

export const createTest = async (test: Test): Promise<Test | null> => {
  const { data, error } = await supabase.from('tests').insert([test]).select().single();
  if (error) {
    console.error('Error creating test:', error);
    return null;
  }
  return data || null;
};

// Test Results
export const getTestResults = async (): Promise<TestResult[]> => {
  const { data, error } = await supabase.from('test_results').select('*');
  if (error) {
    console.error('Error fetching test results:', error);
    return [];
  }
  return data || [];
};

export const getTestResultsByStudent = async (studentId: string): Promise<TestResult[]> => {
  const { data, error } = await supabase.from('test_results').select('*').eq('studentId', studentId);
  if (error) {
    console.error('Error fetching student test results:', error);
    return [];
  }
  return data || [];
};

export const getTestResultsByTest = async (testId: string): Promise<TestResult[]> => {
  const { data, error } = await supabase.from('test_results').select('*').eq('testId', testId);
  if (error) {
    console.error('Error fetching test results:', error);
    return [];
  }
  return data || [];
};

export const addTestResult = async (result: Omit<TestResult, 'id'>): Promise<TestResult | null> => {
  const { data, error } = await supabase.from('test_results').insert([result]).select().single();
  if (error) {
    console.error('Error adding test result:', error);
    return null;
  }
  return data || null;
};

// Fees
export const getFees = async (): Promise<Fee[]> => {
  const { data, error } = await supabase.from('fees').select('*');
  if (error) {
    console.error('Error fetching fees:', error);
    return [];
  }
  return data || [];
};

export const getFeesByStudent = async (studentId: string): Promise<Fee[]> => {
  const { data, error } = await supabase.from('fees').select('*').eq('studentId', studentId);
  if (error) {
    console.error('Error fetching student fees:', error);
    return [];
  }
  return data || [];
};

export const updateFeeStatus = async (feeId: string, status: string, paidDate?: string): Promise<Fee | null> => {
  const updateData: any = { status };
  if (paidDate) {
    updateData.paidDate = paidDate;
  }
  const { data, error } = await supabase.from('fees').update(updateData).eq('id', feeId).select().single();
  if (error) {
    console.error('Error updating fee:', error);
    return null;
  }
  return data || null;
};

export const createFee = async (fee: Fee): Promise<Fee | null> => {
  const { data, error } = await supabase.from('fees').insert([fee]).select().single();
  if (error) {
    console.error('Error creating fee:', error);
    return null;
  }
  return data || null;
};
