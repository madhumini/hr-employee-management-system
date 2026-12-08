
export interface Shift {
  shiftId: number;
  shiftName: string;
  startTime: string;
  endTime: string;
  gracePeriodMinutes: number;
  isActive: boolean;
}

export interface EmployeeShift {
  employeeShiftId: number;
  shiftId: number;
  shiftName: string;
  startTime: string;
  endTime: string;
  gracePeriodMinutes: number;
  effectiveFrom: string;
  effectiveTo?: string;
}

export interface Attendance {
  attendanceId: number;
  employeeId: number;
  employeeCode?: string;
  firstName?: string;
  lastName?: string;
  attendanceDate: string;
  clockIn?: string;
  clockOut?: string;
  status: string;
  isLate: boolean;
  isEarlyDeparture: boolean;
  workingHours?: number;
  remarks?: string;
  shiftName?: string;
  startTime?: string;
  endTime?: string;
}

export interface ShiftCreate {
  shiftName: string;
  startTime: string;
  endTime: string;
  gracePeriodMinutes: number;
}

export interface EmployeeShiftAssign {
  employeeId: number;
  shiftId: number;
  effectiveFrom: string;
}

export interface AttendanceUpdate {
  clockIn: string | null;
  clockOut: string | null;
  status: string;
  remarks: string;
}
