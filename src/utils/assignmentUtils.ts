// utils/assignmentUtils.ts
import { Assignment, AssessmentType } from '../../types';

/**
 * Defines the structure for a student's assignment progress summary.
 */
export interface AssignmentProgress {
  homework: { total: number; submitted: number; graded: number; overdueNotSubmitted: number };
  groupWork: { total: number; graded: number };
  exposition: { total: number; graded: number };
  notebookReview: { total: number; graded: number };
  bookReview: { total: number; graded: number };
  signatureReview: { total: number; graded: number };
  overall: { totalAssignments: number; submittedAssignments: number; gradedAssignments: number; overdueNotSubmittedAssignments: number };
}

/**
 * Calculates a detailed summary of assignment progress for a given student.
 * @param {string} studentId - The ID of the student.
 * @param {Assignment[]} allAssignments - An array of all detailed assignment records.
 * @returns {AssignmentProgress} An object containing detailed progress metrics.
 */
export const getAssignmentProgress = (studentId: string, allAssignments: Assignment[]): AssignmentProgress => {
  const studentAssignments = allAssignments.filter(a => a.studentId === studentId);
  const today = new Date(new Date().toDateString());

  const homework = studentAssignments.filter(a => a.type === AssessmentType.HOMEWORK);
  const groupWork = studentAssignments.filter(a => a.type === AssessmentType.GROUP_WORK);
  const exposition = studentAssignments.filter(a => a.type === AssessmentType.EXPOSITION);
  const notebookReview = studentAssignments.filter(a => a.type === AssessmentType.NOTEBOOK_REVIEW);
  const bookReview = studentAssignments.filter(a => a.type === AssessmentType.BOOK_REVIEW);
  const signatureReview = studentAssignments.filter(a => a.type === AssessmentType.SIGNATURE_REVIEW);

  const countOverdueNotSubmitted = (assignmentsArray: Assignment[]) => {
    return assignmentsArray.filter(a => {
      const dueDate = new Date(a.dueDate);
      return dueDate < today && !a.isSubmitted;
    }).length;
  };

  const homeworkOverdueNotSubmitted = countOverdueNotSubmitted(homework);

  const totalAssignments = studentAssignments.length;
  const submittedAssignments = studentAssignments.filter(a => a.isSubmitted).length;
  const gradedAssignments = studentAssignments.filter(a => a.isGraded).length;
  const overdueNotSubmittedAssignments = countOverdueNotSubmitted(studentAssignments);

  return {
    homework: {
      total: homework.length,
      submitted: homework.filter(a => a.isSubmitted).length,
      graded: homework.filter(a => a.isGraded).length,
      overdueNotSubmitted: homeworkOverdueNotSubmitted,
    },
    groupWork: {
      total: groupWork.length,
      graded: groupWork.filter(a => a.isGraded).length,
    },
    exposition: {
      total: exposition.length,
      graded: exposition.filter(a => a.isGraded).length,
    },
    notebookReview: {
      total: notebookReview.length,
      graded: notebookReview.filter(a => a.isGraded).length,
    },
    bookReview: {
      total: bookReview.length,
      graded: bookReview.filter(a => a.isGraded).length,
    },
    signatureReview: {
      total: signatureReview.length,
      graded: signatureReview.filter(a => a.isGraded).length,
    },
    overall: {
      totalAssignments,
      submittedAssignments,
      gradedAssignments,
      overdueNotSubmittedAssignments,
    }
  };
};
