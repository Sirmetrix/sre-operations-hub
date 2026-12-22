export type ReviewModerationStatus = 'pending' | 'approved' | 'rejected';

export interface ReviewActionState {
  status: ReviewModerationStatus;
  /** Approve button only when the review is not already approved. */
  showApprove: boolean;
  /** Reject button only when the review is not already rejected. */
  showReject: boolean;
  statusLabel: string;
}

export function reviewActionState(value: unknown): ReviewActionState {
  const status: ReviewModerationStatus = value === 'approved' || value === 'rejected' ? value : 'pending';
  return {
    status,
    showApprove: status !== 'approved',
    showReject: status !== 'rejected',
    statusLabel: status === 'approved' ? 'Approved ✓' : status === 'rejected' ? 'Rejected' : 'Pending approval',
  };
}
