import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { TableModule } from 'primeng/table';
import { DialogModule } from 'primeng/dialog';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { TagModule } from 'primeng/tag';
import { TooltipModule } from 'primeng/tooltip';
import { TextareaModule } from 'primeng/textarea';

interface Student {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: 'student' | 'parent';
  enrolledCourses: string[];
  status: 'active' | 'inactive';
  lastLogin?: string;
  createdAt: string;
}

interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning';
  date: string;
}

@Component({
  selector: 'app-admin-users',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ButtonModule,
    TableModule,
    DialogModule,
    InputTextModule,
    SelectModule,
    TagModule,
    TooltipModule,
    TextareaModule
  ],
  templateUrl: './admin-users.component.html',
  styleUrls: ['./admin-users.component.scss']
})
export class AdminUsersComponent implements OnInit {
  users: Student[] = [];
  filteredUsers: Student[] = [];
  searchQuery = '';
  loading = false;

  // Dialog states
  showCreateDialog = false;
  showViewDialog = false;
  showNotificationDialog = false;
  showTimetableDialog = false;

  // Form data
  newUser = {
    name: '',
    email: '',
    phone: '',
    password: '',
    role: 'student' as 'student' | 'parent',
    courses: [] as string[]
  };

  selectedUser: Student | null = null;

  notification = {
    title: '',
    message: '',
    type: 'info' as 'info' | 'success' | 'warning'
  };

  timetable = {
    monday: '',
    tuesday: '',
    wednesday: '',
    thursday: '',
    friday: '',
    saturday: ''
  };

  roleOptions = [
    { label: 'Student', value: 'student' },
    { label: 'Parent', value: 'parent' }
  ];

  courseOptions = [
    { label: 'NEET Preparation', value: 'neet' },
    { label: 'JEE Mains Preparation', value: 'jee' },
    { label: 'Class 9 Foundation', value: 'class9' },
    { label: 'Class 10 Foundation', value: 'class10' },
    { label: 'Personal Tutoring', value: 'tutoring' }
  ];

  notificationTypes = [
    { label: 'Information', value: 'info' },
    { label: 'Success', value: 'success' },
    { label: 'Warning', value: 'warning' }
  ];

  // Mock student dashboard data
  studentDashboard = {
    streak: 0,
    points: 0,
    coursesProgress: [] as { name: string; progress: number }[],
    recentActivity: [] as { action: string; date: string }[],
    notifications: [] as Notification[]
  };

  ngOnInit() {
    this.loadUsers();
  }

  loadUsers() {
    this.loading = true;
    // Mock data - replace with Supabase query
    this.users = [
      {
        id: '1',
        name: 'Rahul Kumar',
        email: 'rahul@example.com',
        phone: '9876543210',
        role: 'student',
        enrolledCourses: ['NEET Preparation'],
        status: 'active',
        lastLogin: '2025-12-29',
        createdAt: '2025-12-01'
      },
      {
        id: '2',
        name: 'Priya Sharma',
        email: 'priya@example.com',
        phone: '9876543211',
        role: 'student',
        enrolledCourses: ['JEE Mains Preparation', 'Personal Tutoring'],
        status: 'active',
        lastLogin: '2025-12-28',
        createdAt: '2025-11-15'
      },
      {
        id: '3',
        name: 'Amit Patel',
        email: 'amit.parent@example.com',
        phone: '9876543212',
        role: 'parent',
        enrolledCourses: [],
        status: 'active',
        lastLogin: '2025-12-27',
        createdAt: '2025-10-20'
      }
    ];
    this.filteredUsers = [...this.users];
    this.loading = false;
  }

  filterUsers() {
    const query = this.searchQuery.toLowerCase();
    this.filteredUsers = this.users.filter(user =>
      user.name.toLowerCase().includes(query) ||
      user.email.toLowerCase().includes(query) ||
      user.phone.includes(query)
    );
  }

  openCreateDialog() {
    this.newUser = {
      name: '',
      email: '',
      phone: '',
      password: '',
      role: 'student',
      courses: []
    };
    this.showCreateDialog = true;
  }

  createUser() {
    if (!this.newUser.name || !this.newUser.email || !this.newUser.password) {
      alert('Please fill in all required fields');
      return;
    }

    // Generate a unique ID
    const newId = Date.now().toString();

    const user: Student = {
      id: newId,
      name: this.newUser.name,
      email: this.newUser.email,
      phone: this.newUser.phone,
      role: this.newUser.role,
      enrolledCourses: this.newUser.courses,
      status: 'active',
      createdAt: new Date().toISOString().split('T')[0]
    };

    // Save to localStorage for demo
    const credentials = JSON.parse(localStorage.getItem('userCredentials') || '[]');
    credentials.push({
      email: this.newUser.email,
      password: this.newUser.password,
      userId: newId
    });
    localStorage.setItem('userCredentials', JSON.stringify(credentials));

    this.users.unshift(user);
    this.filteredUsers = [...this.users];
    this.showCreateDialog = false;

    alert(`User created successfully!\nLogin: ${this.newUser.email}\nPassword: ${this.newUser.password}`);
  }

  viewStudent(user: Student) {
    this.selectedUser = user;
    // Load mock dashboard data
    this.studentDashboard = {
      streak: Math.floor(Math.random() * 30) + 1,
      points: Math.floor(Math.random() * 5000) + 500,
      coursesProgress: user.enrolledCourses.map(course => ({
        name: course,
        progress: Math.floor(Math.random() * 80) + 20
      })),
      recentActivity: [
        { action: 'Completed Biology Quiz', date: '2025-12-28' },
        { action: 'Watched Video: Cell Division', date: '2025-12-27' },
        { action: 'Submitted Assignment', date: '2025-12-26' }
      ],
      notifications: JSON.parse(localStorage.getItem(`notifications_${user.id}`) || '[]')
    };
    this.showViewDialog = true;
  }

  openNotificationDialog(user: Student) {
    this.selectedUser = user;
    this.notification = { title: '', message: '', type: 'info' };
    this.showNotificationDialog = true;
  }

  sendNotification() {
    if (!this.selectedUser || !this.notification.title || !this.notification.message) {
      alert('Please fill in all fields');
      return;
    }

    const newNotification: Notification = {
      id: Date.now().toString(),
      title: this.notification.title,
      message: this.notification.message,
      type: this.notification.type,
      date: new Date().toISOString()
    };

    // Save to localStorage for demo
    const key = `notifications_${this.selectedUser.id}`;
    const existing = JSON.parse(localStorage.getItem(key) || '[]');
    existing.unshift(newNotification);
    localStorage.setItem(key, JSON.stringify(existing));

    this.showNotificationDialog = false;
    alert(`Notification sent to ${this.selectedUser.name}!`);
  }

  openTimetableDialog(user: Student) {
    this.selectedUser = user;
    // Load existing timetable from localStorage
    const saved = JSON.parse(localStorage.getItem(`timetable_${user.id}`) || '{}');
    this.timetable = {
      monday: saved.monday || '',
      tuesday: saved.tuesday || '',
      wednesday: saved.wednesday || '',
      thursday: saved.thursday || '',
      friday: saved.friday || '',
      saturday: saved.saturday || ''
    };
    this.showTimetableDialog = true;
  }

  saveTimetable() {
    if (!this.selectedUser) return;

    localStorage.setItem(`timetable_${this.selectedUser.id}`, JSON.stringify(this.timetable));
    this.showTimetableDialog = false;
    alert(`Timetable saved for ${this.selectedUser.name}!`);
  }

  toggleUserStatus(user: Student) {
    user.status = user.status === 'active' ? 'inactive' : 'active';
  }

  getStatusSeverity(status: string): 'success' | 'danger' | 'info' | 'warn' | 'secondary' | 'contrast' | undefined {
    return status === 'active' ? 'success' : 'danger';
  }

  getRoleSeverity(role: string): 'success' | 'danger' | 'info' | 'warn' | 'secondary' | 'contrast' | undefined {
    return role === 'student' ? 'info' : 'secondary';
  }
}
