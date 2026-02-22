import { supabase } from './supabase';
import {
  mockUsers,
  mockBatches,
  mockStudents,
  mockTeachers,
  mockAttendance,
  mockTests,
  mockTestResults,
  mockFees,
} from '@/data/mockData';

export const seedDatabase = async () => {
  try {
    console.log('Starting database seeding...');

    // Insert Users
    console.log('Inserting users...');
    const { error: usersError } = await supabase.from('users').insert(mockUsers);
    if (usersError) console.error('Error inserting users:', usersError);
    else console.log('Users inserted successfully');

    // Insert Batches
    console.log('Inserting batches...');
    const { error: batchesError } = await supabase.from('batches').insert(mockBatches);
    if (batchesError) console.error('Error inserting batches:', batchesError);
    else console.log('Batches inserted successfully');

    // Insert Students
    console.log('Inserting students...');
    const { error: studentsError } = await supabase.from('students').insert(mockStudents);
    if (studentsError) console.error('Error inserting students:', studentsError);
    else console.log('Students inserted successfully');

    // Insert Teachers
    console.log('Inserting teachers...');
    const { error: teachersError } = await supabase.from('teachers').insert(mockTeachers);
    if (teachersError) console.error('Error inserting teachers:', teachersError);
    else console.log('Teachers inserted successfully');

    // Insert Attendance
    console.log('Inserting attendance...');
    const { error: attendanceError } = await supabase.from('attendance').insert(mockAttendance);
    if (attendanceError) console.error('Error inserting attendance:', attendanceError);
    else console.log('Attendance inserted successfully');

    // Insert Tests
    console.log('Inserting tests...');
    const { error: testsError } = await supabase.from('tests').insert(mockTests);
    if (testsError) console.error('Error inserting tests:', testsError);
    else console.log('Tests inserted successfully');

    // Insert Test Results
    console.log('Inserting test results...');
    const { error: testResultsError } = await supabase.from('test_results').insert(mockTestResults);
    if (testResultsError) console.error('Error inserting test results:', testResultsError);
    else console.log('Test results inserted successfully');

    // Insert Fees
    console.log('Inserting fees...');
    const { error: feesError } = await supabase.from('fees').insert(mockFees);
    if (feesError) console.error('Error inserting fees:', feesError);
    else console.log('Fees inserted successfully');

    console.log('Database seeding completed!');
  } catch (error) {
    console.error('Error seeding database:', error);
  }
};
