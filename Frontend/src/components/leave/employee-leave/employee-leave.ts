
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { LeaveService } from '../../../services/leave.service';
import {
  LeaveType,
  LeaveBalance,
  LeaveRequest,
  LeaveRequestCreate
} from '../../../models/leave.model';

@Component({
  selector: 'app-employee-leave',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './employee-leave.html',
  styleUrl: './employee-leave.css'
})
export class EmployeeLeaveComponent implements OnInit {

  leaveTypes: LeaveType[] = [];
  balances: LeaveBalance[] = [];
  myRequests: LeaveRequest[] = [];

  loading = false;
  submitting = false;
  errorMessage = '';
  successMessage = '';

  currentYear = new Date().getFullYear();

  leaveForm: LeaveRequestCreate = {
    leaveTypeId: 0,
    startDate: '',
    endDate: '',
    reason: ''
  };

  constructor(private leaveService: LeaveService) {}

  ngOnInit(): void {
    this.loadLeaveTypes();
    this.loadBalances();
    this.loadMyRequests();
  }

  loadLeaveTypes(): void {
    this.leaveService.getTypes().subscribe({
      next: (data) => {
        this.leaveTypes = data;
      },
      error: () => {
        this.errorMessage = 'Unable to load leave types.';
      }
    });
  }

  loadBalances(): void {
    this.leaveService.getMyBalances(this.currentYear).subscribe({
      next: (data) => {
        this.balances = data;
      },
      error: (error) => {
        this.errorMessage =
          error.error?.message || 'Unable to load leave balances.';
      }
    });
  }

  loadMyRequests(): void {
    this.loading = true;

    this.leaveService.getMyRequests().subscribe({
      next: (data) => {
        this.myRequests = data;
        this.loading = false;
      },
      error: () => {
        this.errorMessage = 'Unable to load your leave requests.';
        this.loading = false;
      }
    });
  }

  submitLeaveRequest(): void {

    this.errorMessage = '';
    this.successMessage = '';

    if (
      !this.leaveForm.leaveTypeId ||
      !this.leaveForm.startDate ||
      !this.leaveForm.endDate ||
      !this.leaveForm.reason.trim()
    ) {
      this.errorMessage = 'Please complete all fields.';
      return;
    }

    if (this.leaveForm.endDate < this.leaveForm.startDate) {
      this.errorMessage = 'End date cannot be before start date.';
      return;
    }

    this.submitting = true;

    this.leaveService.createRequest(this.leaveForm).subscribe({
      next: () => {
        this.successMessage = 'Leave request submitted successfully.';

        this.leaveForm = {
          leaveTypeId: 0,
          startDate: '',
          endDate: '',
          reason: ''
        };

        this.submitting = false;

        this.loadMyRequests();
        this.loadBalances();
      },
      error: (error) => {
        this.errorMessage =
          error.error?.message ||
          error.error ||
          'Unable to submit leave request. Please check your dates and leave balance.';

        this.submitting = false;
      }
    });
  }

  cancelLeaveRequest(requestId: number): void {

    const confirmed = confirm(
      'Are you sure you want to cancel this leave request?'
    );

    if (!confirmed) {
      return;
    }

    this.leaveService.cancelRequest(requestId).subscribe({
      next: () => {
        this.successMessage = 'Leave request cancelled successfully.';
        this.errorMessage = '';

        this.loadMyRequests();
        this.loadBalances();
      },
      error: (error) => {
        this.errorMessage =
          error.error?.message ||
          'Unable to cancel this leave request.';
      }
    });
  }

  getStatusClass(status: string): string {
    switch (status?.toLowerCase()) {
      case 'approved':
        return 'status-approved';

      case 'rejected':
        return 'status-rejected';

      case 'pending':
        return 'status-pending';

      case 'cancelled':
        return 'status-cancelled';

      default:
        return '';
    }
  }
}
