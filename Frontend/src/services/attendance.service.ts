
import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

import {
  Shift,
  EmployeeShift,
  Attendance,
  ShiftCreate,
  EmployeeShiftAssign,
  AttendanceUpdate
} from '../models/attendance.model';

@Injectable({
  providedIn: 'root'
})
export class AttendanceService {

  private apiUrl = 'https://localhost:7244/api/attendance';

  constructor(private http: HttpClient) {}

  // Shared shift operations

  getShifts(): Observable<Shift[]> {
    return this.http.get<Shift[]>(`${this.apiUrl}/shifts`);
  }

  // HR: Create shift

  createShift(data: ShiftCreate): Observable<any> {
    return this.http.post(`${this.apiUrl}/shifts`, data);
  }

  // HR: Update shift

  updateShift(id: number, data: ShiftCreate): Observable<any> {
    return this.http.put(`${this.apiUrl}/shifts/${id}`, data);
  }

  // HR: Assign shift

  assignShift(data: EmployeeShiftAssign): Observable<any> {
    return this.http.post(`${this.apiUrl}/assign-shift`, data);
  }

  // Employee: Get own shift

  getMyShift(date?: string): Observable<EmployeeShift> {
    let params = new HttpParams();

    if (date) {
      params = params.set('date', date);
    }

    return this.http.get<EmployeeShift>(
      `${this.apiUrl}/my-shift`,
      { params }
    );
  }

  // Employee: Clock in

  clockIn(): Observable<Attendance> {
    return this.http.post<Attendance>(
      `${this.apiUrl}/clock-in`, {}
    );
  }

  // Employee: Clock out

  clockOut(): Observable<Attendance> {
    return this.http.post<Attendance>(
      `${this.apiUrl}/clock-out`, {}
    );
  }

  // Employee: Own attendance history

  getMyAttendance(
    fromDate?: string,
    toDate?: string
  ): Observable<Attendance[]> {

    let params = new HttpParams();

    if (fromDate) {
      params = params.set('fromDate', fromDate);
    }

    if (toDate) {
      params = params.set('toDate', toDate);
    }

    return this.http.get<Attendance[]>(
      `${this.apiUrl}/my-attendance`,
      { params }
    );
  }

  // HR: All attendance

  getAllAttendance(
    fromDate?: string,
    toDate?: string,
    employeeId?: number,
    status?: string
  ): Observable<Attendance[]> {

    let params = new HttpParams();

    if (fromDate) {
      params = params.set('fromDate', fromDate);
    }

    if (toDate) {
      params = params.set('toDate', toDate);
    }

    if (employeeId) {
      params = params.set('employeeId', employeeId);
    }

    if (status) {
      params = params.set('status', status);
    }

    return this.http.get<Attendance[]>(
      this.apiUrl,
      { params }
    );
  }

  // HR: Correct attendance

  updateAttendance(
    id: number,
    data: AttendanceUpdate
  ): Observable<any> {

    return this.http.put(
      `${this.apiUrl}/${id}`,
      data
    );
  }
}
