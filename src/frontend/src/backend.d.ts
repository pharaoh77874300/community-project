import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface StaffLoanRow {
    id: string;
    remainingAmount: number;
    startMonth: string;
    staffId: string;
    createdAt: bigint;
    monthlyDeduction: number;
    notes: string;
    principalAmount: number;
}
export interface PromotionClassBreakdown {
    graduated: bigint;
    className: string;
    failed: bigint;
    promoted: bigint;
}
export interface StaffLeave {
    id: bigint;
    status: LeaveStatus;
    appliedAt: bigint;
    endDate: string;
    staffName: string;
    staffId: string;
    reviewedAt?: bigint;
    reviewedBy?: string;
    startDate: string;
    reason: string;
}
export interface SmartTimetableEntry {
    day: string;
    subjectName: string;
    date: string;
    isLocked: boolean;
    classLevel: ClassLevel;
    position: bigint;
}
export interface SmartExamTimetable {
    id: bigint;
    startTime: string;
    status: string;
    endDate: string;
    endTime: string;
    entries: Array<SmartTimetableEntry>;
    sessionId: string;
    examName: string;
    participatingClasses: Array<ClassLevel>;
    startDate: string;
}
export interface RestoreStats {
    alumniRecords: bigint;
    staffLoans: bigint;
    expenseHeads: bigint;
    total: bigint;
    libraryIssues: bigint;
    userAccounts: bigint;
    examTimetables: bigint;
    staffIncentives: bigint;
    students: bigint;
    subjects: bigint;
    notifications: bigint;
    inventory: bigint;
    feeCollections: bigint;
    expenseEntries: bigint;
    staffPayouts: bigint;
    subjectClassMaps: bigint;
    syllabusContents: bigint;
    chatRooms: bigint;
    classTimetables: bigint;
    studentOldBalances: bigint;
    staff: bigint;
    payrollRecords: bigint;
    feeHeadings: bigint;
    sessions: bigint;
    attendance: bigint;
    studentDiscounts: bigint;
    staffAttendance: bigint;
    pickupPoints: bigint;
    subjectAssignments: bigint;
    enhancedPayroll: bigint;
    inventoryTx: bigint;
    deviceAttendance: bigint;
    sections: bigint;
    syllabusChapters: bigint;
    routes: bigint;
    faceEnrollments: bigint;
    feePlans: bigint;
    libraryBooks: bigint;
}
export interface ExamScheduleEntry {
    startTime: string;
    endTime: string;
    date: string;
    room?: string;
    subjectId: string;
    invigilatorId?: string;
}
export interface SyllabusChapter {
    id: string;
    title: string;
    chapterNo: bigint;
    completionPercent: bigint;
    topics: Array<string>;
    subjectId: string;
    classLevel: string;
}
export interface EnhancedPayrollRecord {
    id: string;
    month: string;
    incentives: number;
    paymentStatus: string;
    staffId: string;
    generatedAt: bigint;
    loanDeduction: number;
    deductions: number;
    netSalary: number;
    payslipNotes: string;
    attendanceDays: number;
    grossSalary: number;
    workingDays: number;
    advancePaid: number;
    absentDays: number;
    payouts: Array<StaffPayout>;
    deductibleDays: number;
}
export interface FaceEnrollmentRecord {
    studentId: string;
    admNo: string;
    descriptorJson: string;
    faceEnrollmentDate?: string;
    photoUrl?: string;
    updatedAt: bigint;
    enrolledBy: string;
    faceEnrolled: boolean;
}
export interface ClassLinks {
    sectionName: string;
    broadcastUrl: string;
    classLevel: string;
    cctvUrl: string;
}
export interface ChatMessage__1 {
    id: bigint;
    content: string;
    groupId: string;
    timestamp: bigint;
    senderName: string;
    senderType: SenderType;
    senderId: string;
    readBy: Array<string>;
}
export interface InventoryItem {
    id: string;
    purchasePrice: bigint;
    name: string;
    unit: string;
    minStock: bigint;
    store: string;
    category: string;
    salePrice: bigint;
    currentStock: bigint;
}
export interface AttendanceRegisterRow {
    studentId: string;
    studentName: string;
    admissionNo: string;
    dailyStatus: Array<[string, RegisterAttendanceStatus]>;
    rollNo?: string;
}
export interface MessageTemplate {
    id: string;
    title: string;
    bodyTemplate: string;
    templateKey: string;
    updatedAt: bigint;
    channel: string;
    placeholders: Array<string>;
}
export interface QAPairRow {
    question: string;
    answer: string;
}
export interface VirtualClass {
    id: string;
    title: string;
    isCompleted: boolean;
    createdBy: string;
    platform: VirtualPlatform;
    meetingLink: string;
    durationMinutes: bigint;
    subjectId?: string;
    classLevel: ClassLevel;
    scheduledAt: string;
}
export interface StaffIncentive {
    id: string;
    month: string;
    staffId: string;
    approvedBy: string;
    createdAt: bigint;
    year: string;
    amount: number;
    reason: string;
}
export interface BookIssueRow {
    id: string;
    issueDate: string;
    status: BookIssueStatus;
    studentId: string;
    fine: bigint;
    dueDate: string;
    bookId: string;
    returnDate?: string;
}
export interface PayrollLeaveDeduction {
    staffName: string;
    staffId: string;
    dailyRate: number;
    leaveDays: bigint;
    deductedAmount: number;
}
export interface ExpenseEntry {
    id: string;
    date: string;
    createdAt: string;
    createdBy: string;
    description: string;
    amount: number;
    headId: string;
}
export interface ChatGroup {
    id: string;
    name: string;
    createdAt: bigint;
    sectionId?: string;
    routeId?: string;
    classLevel?: string;
    memberIds: Array<string>;
    sessionId: string;
    groupType: GroupType;
}
export interface PayrollRow {
    id: string;
    status: PayrollStatus;
    month: string;
    staffId: string;
    generatedBy: string;
    presentDays: bigint;
    year: string;
    deductions: bigint;
    netSalary: bigint;
    totalDays: bigint;
    additions: bigint;
    paymentDate?: string;
    basicSalary: bigint;
}
export interface Student {
    id: string;
    status: StudentStatus;
    transportPickupPointId?: string;
    admNo: string;
    dateOfBirth: string;
    prevSchool?: string;
    admissionDate?: string;
    createdAt: bigint;
    srNo?: string;
    fullName: string;
    motherName: string;
    photoUrl?: string;
    permanentAddress: string;
    aadhaarNo?: string;
    sectionId: string;
    session: string;
    fatherName: string;
    bloodGroup?: string;
    gender: string;
    apaarNo?: string;
    currentAddress: string;
    category?: string;
    classLevel: ClassLevel;
    busNo?: string;
    motherMobile?: string;
    mobile?: string;
    penNo?: string;
    religion?: string;
    transportRouteId?: string;
    fatherMobile: string;
}
export interface FeePaymentEntry {
    id: string;
    isDeleted: boolean;
    studentId: string;
    collectedBy: string;
    totalAmount: bigint;
    paymentDate: string;
    receiptNo: string;
}
export interface StaffIncentiveRow {
    id: string;
    month: string;
    staffId: string;
    approvedBy: string;
    createdAt: bigint;
    year: string;
    amount: number;
    reason: string;
}
export interface DashboardStatsV2 {
    monthlyFeeData: Array<MonthlyFeeTotal>;
    totalClasses: bigint;
    feesCollectedToday: bigint;
    totalStudents: bigint;
    recentActivity: Array<ActivityEntry>;
    totalStaff: bigint;
    feesCollectedThisMonth: bigint;
    staffAttendancePct?: number;
    feesCollectedThisYear: bigint;
    pendingFeesTotal: bigint;
    attendanceTodayPercent?: number;
    feesCollectedTodayBreakdown: Array<FeePaymentSummary>;
    totalSections: bigint;
}
export interface BlogComment {
    id: string;
    status: CommentStatus;
    content: string;
    authorId: string;
    createdAt: bigint;
    authorName: string;
    postId: string;
}
export interface AcademicPerformanceReport {
    examSummaries: Array<ExamSummary>;
    studentId: string;
    combinedGrade: string;
    combinedPercentage: number;
    sessionId: string;
    overallPassed: boolean;
}
export interface FeePaymentSummary {
    admNo: string;
    studentName: string;
    receiverName: string;
    paymentMode: string;
    receiptNo: string;
    amount: bigint;
    className: string;
}
export interface TransportRoute {
    id: string;
    driverMobile: string;
    routeName: string;
    routeNo: string;
    busNo: string;
    capacity: bigint;
    driverName: string;
}
export interface FeeRegisterEntry {
    id: string;
    studentId: string;
    balance: bigint;
    studentName: string;
    sectionName: string;
    collectedBy: string;
    totalDue: bigint;
    lateFees: bigint;
    totalAmount: bigint;
    paymentDate: string;
    headingItems: Array<{
        headingName: string;
        month: string;
        headingId: string;
        amount: bigint;
    }>;
    paymentMode: string;
    receiptNo: string;
    sessionId: string;
    months: Array<string>;
    className: string;
    previousBalance: number;
    discountTotal: bigint;
}
export interface IndexPageConfig {
    customLinks: Array<CustomLink>;
    isPublished: boolean;
    ctaButtonText: string;
    ctaButtonColor: string;
    heroSubtitle: string;
    heroTextColor: string;
    heroImageFileId: string;
    heroBgColor: string;
    sections: Array<IndexPageSection>;
    heroTitle: string;
}
export interface ChapterWithQA {
    qas: Array<QAPair>;
    title: string;
    chapterId: string;
    chapterNo: bigint;
    userProvidedQuestions: Array<string>;
    approvalStatus: string;
    completionPercent: bigint;
    topics: Array<string>;
    subjectId: string;
    classLevel: string;
}
export interface PromiseDate {
    id: string;
    status: PromiseDateStatus;
    studentId: string;
    studentName: string;
    note: string;
    createdAt: bigint;
    createdBy: string;
    rescheduleHistory: Array<RescheduleEntry>;
    section: string;
    promisedDate: string;
    amount: bigint;
    className: string;
}
export interface StaffYearEndSummary {
    totalDeductions: number;
    totalEarned: number;
    totalPaid: number;
    monthsUnpaid: bigint;
    monthsPartiallyPaid: bigint;
    monthsFullyPaid: bigint;
    totalIncentives: number;
}
export interface StaffAttendanceRecord {
    id: bigint;
    month: bigint;
    staffName: string;
    staffId: string;
    date: string;
    year: bigint;
    inTime?: string;
    deviceType: AttendanceDevice;
    outTime?: string;
}
export interface RescheduleEntry {
    previousDate: string;
    newDate: string;
    rescheduledAt: bigint;
    reason: string;
}
export interface Notification {
    id: string;
    title: string;
    notifType: string;
    createdAt: bigint;
    createdBy: string;
    isRead: boolean;
    targetClassLevel?: ClassLevel;
    targetStudentId?: string;
    message: string;
    targetRole?: string;
}
export interface CopyResult {
    skipped: bigint;
    errors: Array<string>;
    copied: bigint;
}
export interface FeeReminderLog {
    id: bigint;
    studentId: string;
    studentName: string;
    parentPhone: string;
    dueDate: string;
    sentAt: bigint;
    reminderType: string;
}
export interface AlumniRow {
    id: string;
    fullName: string;
    graduationYear: string;
    photoUrl?: string;
    email?: string;
    currentCity?: string;
    mobile?: string;
    currentOccupation?: string;
    className: string;
}
export interface StudentOldBalanceRow {
    id: string;
    previousYearDue?: number;
    studentId: string;
    addedAt: bigint;
    sessionId: string;
    amount: number;
}
export interface StudentRow {
    id: string;
    status: StudentStatus;
    transportPickupPointId?: string;
    admNo: string;
    dateOfBirth: string;
    prevSchool?: string;
    admissionDate?: string;
    createdAt: bigint;
    srNo?: string;
    fullName: string;
    motherName: string;
    photoUrl?: string;
    permanentAddress: string;
    aadhaarNo?: string;
    sectionId: string;
    session: string;
    fatherName: string;
    bloodGroup?: string;
    gender: string;
    apaarNo?: string;
    currentAddress: string;
    category?: string;
    classLevel: ClassLevel;
    busNo?: string;
    motherMobile?: string;
    mobile?: string;
    penNo?: string;
    religion?: string;
    transportRouteId?: string;
    fatherMobile: string;
}
export interface StaffLoan {
    id: string;
    remainingAmount: number;
    startMonth: string;
    staffId: string;
    createdAt: bigint;
    monthlyDeduction: number;
    notes: string;
    principalAmount: number;
}
export interface PromotionAllResult {
    totalPromoted: bigint;
    breakdown: Array<PromotionClassBreakdown>;
    totalGraduated: bigint;
    totalFailed: bigint;
}
export type LoginResult = {
    __kind__: "ok";
    ok: {
        username: string;
        userId: bigint;
        role: string;
    };
} | {
    __kind__: "err";
    err: string;
} | {
    __kind__: "locked";
    locked: {
        message: string;
        remainingSeconds: bigint;
    };
};
export interface DeviceConfig {
    port?: bigint;
    updatedAt: bigint;
    usbPort?: string;
    deviceId?: string;
    deviceType: string;
    ipAddress?: string;
}
export interface BookRow {
    id: string;
    title: string;
    availableCopies: bigint;
    isbn: string;
    publisher?: string;
    photoUrl?: string;
    author: string;
    totalCopies: bigint;
    category: string;
    shelfLocation?: string;
}
export interface AppSettingsRow {
    gpayEnabled: boolean;
    payuEnabled: boolean;
    whatsappApiKey?: string;
    whatsappApiUrl?: string;
    activeTheme: string;
    razorpayEnabled: boolean;
    upiId?: string;
    messageTemplates: Array<[string, string]>;
    dashboardBgUrl?: string;
}
export interface ExamSubjectConfig {
    partNames?: Array<string>;
    subjectName: string;
    subjectId: string;
    maxMarks: number;
    passingMarks: number;
}
export interface MCQQuestion {
    id: string;
    marks: bigint;
    correctOption: bigint;
    question: string;
    options: Array<string>;
}
export interface ExpenseHead {
    id: string;
    name: string;
    createdAt: string;
    color: string;
    type: string;
}
export interface ExamTimetableRow {
    id: string;
    session: string;
    classLevel: ClassLevel;
    schedule: Array<ExamScheduleEntryRow>;
    examName: string;
}
export interface StudentOldBalance {
    id: string;
    previousYearDue?: number;
    studentId: string;
    addedAt: bigint;
    sessionId: string;
    amount: number;
}
export interface ExamSummary {
    subjectMarks: Array<SubjectMarkEntry>;
    examConfigId: string;
    overallGrade: string;
    overallPassed: boolean;
    examName: string;
    percentage: number;
}
export interface StudentFeeCollectionData {
    previousYearDue: number;
    transportPickupPointId?: string;
    studentId: string;
    admNo: string;
    studentName: string;
    payments: Array<FeePayment>;
    sectionName: string;
    previousYearSession: string;
    feePlan?: FeePlan;
    discounts: Array<StudentDiscount>;
    photoUrl?: string;
    totalPaid: bigint;
    transportMonthlyFare: number;
    fatherName: string;
    oldBalanceAmount: number;
    transportRouteId?: string;
    className: string;
    fatherMobile: string;
    inventoryDue: bigint;
}
export interface ChatRoomRow {
    id: string;
    members: Array<string>;
    name: string;
    createdAt: bigint;
    createdBy: string;
    roomType: ChatRoomType;
}
export interface InventoryTransaction {
    id: string;
    itemId: string;
    balanceAmount: bigint;
    transactionType: InvTxType;
    date: string;
    createdBy: string;
    receivedAmount: bigint;
    sellerName: string;
    totalAmount: bigint;
    quantity: bigint;
    buyerAdmNo: string;
    buyerName: string;
    unitPrice: bigint;
    remarks?: string;
}
export interface FeePaymentRow {
    studentId: string;
    studentName: string;
    sectionName: string;
    date: string;
    feeHeads: Array<string>;
    amountPaid: bigint;
    admissionNo: string;
    paymentMode: string;
    receiptNo: string;
    className: string;
}
export interface EsslDevice {
    id: string;
    name: string;
    createdAt: bigint;
    port: bigint;
    isActive: boolean;
    deviceId: string;
    ipAddress: string;
}
export interface CertificateTemplate {
    id: string;
    backgroundImageUrl?: string;
    elementsJson: string;
    name: string;
    createdAt: bigint;
    isActive: boolean;
    isBuiltIn: boolean;
    updatedAt: bigint;
    printType: string;
}
export interface SubjectClassMap {
    classLevels: Array<ClassLevel>;
    subjectId: string;
}
export interface TeacherTimetableEntry {
    startTime: string;
    endTime: string;
    subjectName: string;
    sectionName: string;
    dayOfWeek: string;
    periodNumber: bigint;
    className: string;
}
export interface SubjectMarkEntry {
    subjectName: string;
    marksObtained: number;
    isPassed: boolean;
    partMarks?: Array<{
        marksObtained: number;
        partName: string;
        maxMarks: number;
    }>;
    grade: string;
    subjectId: string;
    maxMarks: number;
    passingMarks: number;
}
export interface Staff {
    id: string;
    status: StaffStatus;
    salary: bigint;
    bankAccount?: string;
    ifscCode?: string;
    designation: string;
    createdAt: bigint;
    fullName: string;
    photoUrl?: string;
    email?: string;
    dateOfJoining: string;
    aadhaarNo?: string;
    employeeId: string;
    address: string;
    mobile: string;
    department: string;
}
export interface BusLocation {
    latitude: number;
    isActive: boolean;
    routeName: string;
    updatedAt: bigint;
    routeId: string;
    longitude: number;
    busId: string;
    driverName: string;
}
export interface OtherFee {
    description: string;
    amount: bigint;
}
export interface ExpenseHead__1 {
    id: string;
    headType: ExpHeadType;
    name: string;
    description?: string;
}
export interface DirectMessage {
    id: string;
    toClassLevel?: string;
    deliveryStatus: string;
    sentAt: string;
    templateKey?: string;
    toStudentId?: string;
    toSection?: string;
    message: string;
    fromUsername: string;
    channel: string;
}
export interface BlogPost {
    id: string;
    status: PostStatus;
    title: string;
    content: string;
    authorId: string;
    createdAt: bigint;
    authorName: string;
    authorRole: string;
    updatedAt: bigint;
}
export interface ClassTimetableEntry {
    startTime: string;
    endTime: string;
    subjectName: string;
    sectionName: string;
    dayOfWeek: string;
    teacherStaffId: string;
    teacherName: string;
    periodNumber: bigint;
    classLevel: ClassLevel;
}
export interface FeeCollectionRow {
    id: string;
    isDeleted: boolean;
    studentId: string;
    balance: bigint;
    balanceCarriedForward: number;
    createdAt: bigint;
    createdBy: string;
    totalDue: bigint;
    upiRef?: string;
    lateFees: bigint;
    totalAmount: bigint;
    paymentDate: string;
    otherFee?: OtherFeeRow;
    paymentMode: string;
    receiptNo: string;
    sessionId: string;
    items: Array<FeePaymentItemRow>;
    remarks?: string;
    discountTotal: bigint;
}
export interface OnlineExam {
    id: string;
    startTime?: string;
    title: string;
    endTime?: string;
    createdBy: string;
    isActive: boolean;
    durationMinutes: bigint;
    subjectId?: string;
    questions: Array<MCQQuestion>;
    classLevel: ClassLevel;
}
export interface PayrollCalculation {
    month: bigint;
    faceCount: bigint;
    staffName: string;
    staffId: string;
    presentDays: bigint;
    year: bigint;
    netPay: bigint;
    monthlySalary: bigint;
    rfidCount: bigint;
    workingDays: bigint;
    absentDays: bigint;
    qrCount: bigint;
    biometricCount: bigint;
}
export interface StaffRow {
    id: string;
    status: StaffStatus;
    salary: bigint;
    bankAccount?: string;
    ifscCode?: string;
    designation: string;
    createdAt: bigint;
    fullName: string;
    photoUrl?: string;
    email?: string;
    dateOfJoining: string;
    aadhaarNo?: string;
    employeeId: string;
    address: string;
    mobile: string;
    department: string;
}
export interface FeePaymentUpdate {
    totalAmount?: number;
    paymentDate?: string;
    paymentMode?: string;
}
export interface ModulePermission {
    moduleId: string;
    canExport: boolean;
    canEdit: boolean;
    canView: boolean;
    canDelete: boolean;
    canCreate: boolean;
    canManageBlog: boolean;
}
export interface InventoryItemRow {
    id: string;
    purchasePrice: bigint;
    name: string;
    unit: string;
    minStock: bigint;
    store: string;
    category: string;
    salePrice: bigint;
    currentStock: bigint;
}
export interface Book {
    id: string;
    title: string;
    availableCopies: bigint;
    isbn: string;
    publisher?: string;
    photoUrl?: string;
    author: string;
    totalCopies: bigint;
    category: string;
    shelfLocation?: string;
}
export interface BackupError {
    recordId: string;
    entityType: string;
    reason: string;
}
export interface OtherFeeRow {
    description: string;
    amount: bigint;
}
export interface AppUser {
    id: bigint;
    contactInfo?: string;
    username: string;
    role: UserRole;
    isActive: boolean;
    passwordHash: string;
}
export interface SubjectPart {
    passMarks: bigint;
    partName: string;
    fullMarks: bigint;
}
export interface GenerateTimetableParams {
    periodStartTimes: Array<string>;
    classSections: Array<[ClassLevel, string]>;
    name: string;
    periodConfigs?: Array<PeriodConfig>;
    periodEndTimes: Array<string>;
    periodsPerDay: bigint;
    sessionId: string;
    workDays: Array<string>;
}
export interface GenerateScheduleParams {
    startTime: string;
    endDate: string;
    endTime: string;
    classSubjects: Array<[ClassLevel, Array<string>]>;
    sessionId: string;
    examName: string;
    participatingClasses: Array<ClassLevel>;
    startDate: string;
}
export interface Section {
    id: string;
    sectionName: string;
    teacherId?: string;
    classLevel: ClassLevel;
    roomNo?: string;
}
export interface ActivityEntry {
    userName: string;
    actionType: string;
    description: string;
    timestamp: bigint;
}
export interface ClassTimetable {
    id: string;
    name: string;
    createdAt: bigint;
    periodConfigs?: Array<PeriodConfig>;
    entries: Array<ClassTimetableEntry>;
    updatedAt: bigint;
    sessionId: string;
}
export interface SubjectAssignment {
    id: string;
    staffId: string;
    subjectName: string;
    minClass?: string;
    createdAt: bigint;
    session: string;
    subjectId: string;
    maxClass?: string;
}
export interface EnhancedPayrollRow {
    id: string;
    month: string;
    incentives: number;
    paymentStatus: string;
    staffId: string;
    generatedAt: bigint;
    loanDeduction: number;
    deductions: number;
    netSalary: number;
    payslipNotes: string;
    attendanceDays: number;
    grossSalary: number;
    workingDays: number;
    advancePaid: number;
    absentDays: number;
    payouts: Array<StaffPayoutRow>;
    deductibleDays: number;
}
export interface BackupPayload {
    alumniRecords?: Array<AlumniRow>;
    staffLoans?: Array<StaffLoanRow>;
    expenseHeads?: Array<ExpenseHead>;
    libraryIssues?: Array<BookIssueRow>;
    userAccounts?: Array<UserAccountRow>;
    examTimetables?: Array<ExamTimetableRow>;
    staffIncentives?: Array<StaffIncentiveRow>;
    students?: Array<StudentRow>;
    subjects?: Array<SubjectRow>;
    notifications?: Array<NotificationRow>;
    inventoryItems?: Array<InventoryItemRow>;
    feeCollections?: Array<FeeCollectionRow>;
    expenseEntries?: Array<ExpenseEntry>;
    staffPayouts?: Array<StaffPayoutRow>;
    subjectClassMaps?: Array<SubjectClassMapRow>;
    syllabusContents?: Array<SyllabusContentRow>;
    attendanceRecords?: Array<AttendanceRow>;
    chatRooms?: Array<ChatRoomRow>;
    classTimetables?: Array<ClassTimetable>;
    studentOldBalances?: Array<StudentOldBalanceRow>;
    staff?: Array<StaffRow>;
    backupVersion?: string;
    payrollRecords?: Array<PayrollRow>;
    backupTimestamp?: bigint;
    feeHeadings?: Array<FeeHeadingRow>;
    sessions?: Array<SessionRow>;
    studentDiscounts?: Array<StudentDiscountRow>;
    appSettings?: AppSettingsRow;
    staffAttendance?: Array<StaffAttendanceRecord>;
    pickupPoints?: Array<PickupPointRow>;
    subjectAssignments?: Array<SubjectAssignment>;
    enhancedPayroll?: Array<EnhancedPayrollRow>;
    inventoryTx?: Array<InventoryTxRow>;
    deviceAttendance?: Array<DeviceAttendanceRecord>;
    sections?: Array<SectionRow>;
    syllabusChapters?: Array<SyllabusChapterRow>;
    routes?: Array<RouteRow>;
    faceEnrollments?: Array<FaceEnrollmentRecord>;
    feePlans?: Array<FeePlanRow>;
    schoolInfo?: SchoolInfoRow;
    libraryBooks?: Array<BookRow>;
}
export interface SyllabusChapterRow {
    id: string;
    title: string;
    chapterNo: bigint;
    completionPercent: bigint;
    topics: Array<string>;
    subjectId: string;
    classLevel: string;
}
export interface SessionRow {
    id: string;
    endDate: string;
    sessionName: string;
    createdAt: bigint;
    isArchived: boolean;
    isActive: boolean;
    startDate: string;
}
export interface DeviceAttendanceRecord {
    id: bigint;
    status: string;
    studentId: bigint;
    studentName: string;
    date: string;
    section: string;
    inTime?: string;
    classLevel: ClassLevel;
    deviceType: AttendanceDevice;
    sessionId: string;
    outTime?: string;
}
export interface UserAccount {
    id: string;
    permissions: Array<string>;
    studentId?: string;
    username: string;
    staffId?: string;
    createdAt: bigint;
    role: string;
    fullName: string;
    isActive: boolean;
    sectionId?: string;
    classLevel?: ClassLevel;
    position?: string;
    principalId: string;
}
export interface InventoryTxRow {
    id: string;
    itemId: string;
    balanceAmount: bigint;
    transactionType: InvTxType;
    date: string;
    createdBy: string;
    receivedAmount: bigint;
    sellerName: string;
    totalAmount: bigint;
    quantity: bigint;
    buyerAdmNo: string;
    buyerName: string;
    unitPrice: bigint;
    remarks?: string;
}
export interface FeePayment {
    id: string;
    isDeleted: boolean;
    studentId: string;
    balance: bigint;
    balanceCarriedForward: number;
    createdAt: bigint;
    createdBy: string;
    totalDue: bigint;
    upiRef?: string;
    lateFees: bigint;
    totalAmount: bigint;
    paymentDate: string;
    otherFee?: OtherFee;
    paymentMode: string;
    receiptNo: string;
    sessionId: string;
    items: Array<FeePaymentItem>;
    remarks?: string;
    discountTotal: bigint;
}
export interface AttendanceBreakdownRow {
    classLevelText: string;
    sectionName: string;
    totalCount: bigint;
    presentCount: bigint;
    sectionId: string;
    absentCount: bigint;
}
export interface SubjectClassMapRow {
    classLevels: Array<ClassLevel>;
    subjectId: string;
}
export interface QAPair {
    question: string;
    answer: string;
}
export interface BackupSettings {
    backupSchedule: BackupSchedule;
    lastBackupTimestamp: bigint;
    backupTime: string;
    backupGmail?: string;
}
export interface PeriodConfig {
    startTime: string;
    durationMinutes: bigint;
    periodNumber: bigint;
    isInterval: boolean;
}
export interface DemandRegisterFilter {
    sectionFilter?: string;
    sessionId: string;
    months: Array<string>;
    headingIds: Array<string>;
    classFilter?: string;
}
export interface PasswordStrengthResult {
    labelText: string;
    score: bigint;
    passedRules: Array<string>;
    failedRules: Array<string>;
}
export interface StaffPayrollRecord {
    id: string;
    status: PayrollMonthStatus;
    month: bigint;
    staffId: string;
    generatedAt: bigint;
    presentDays: bigint;
    deduction: bigint;
    year: bigint;
    freeLeave: bigint;
    netPay: bigint;
    amountPaid: bigint;
    lockedAt?: bigint;
    notes: string;
    workingDays: bigint;
    absentDays: bigint;
    baseSalary: bigint;
    deductibleDays: bigint;
}
export interface FeePaymentItemRow {
    month: string;
    headingId: string;
    amount: bigint;
}
export interface ChatMessage {
    id: string;
    attachmentUrl?: string;
    isDeleted: boolean;
    content: string;
    sentAt: bigint;
    roomId: string;
    senderId: string;
}
export interface AttendanceRow {
    id: string;
    status: AttendanceStatus;
    studentId: string;
    date: string;
    markedBy: string;
    sessionId: string;
    remarks?: string;
}
export interface Subject {
    id: string;
    code: string;
    name: string;
    maxMarks: bigint;
    classLevel: ClassLevel;
    passingMarks: bigint;
}
export interface RolePermissions {
    moduleEnabled: Array<[string, boolean]>;
    role: UserRole;
    modulePermissions: Array<ModulePermission>;
}
export interface ExamTimetable {
    id: string;
    session: string;
    classLevel: ClassLevel;
    schedule: Array<ExamScheduleEntry>;
    examName: string;
}
export interface PasswordPolicy {
    requireUppercase: boolean;
    requireSpecial: boolean;
    requireDigit: boolean;
    requireLowercase: boolean;
    minLength: bigint;
}
export interface HomeworkSubmission {
    id: string;
    attachmentUrl?: string;
    content?: string;
    studentId: string;
    homeworkId: string;
    submittedAt: bigint;
    feedback?: string;
    grade?: string;
}
export interface SyllabusContent {
    contentText: string;
    generatedQA: Array<QAPair>;
    approvedAt?: bigint;
    rejectionReason?: string;
    submittedAt?: bigint;
    chapterId: string;
    userProvidedQuestions: Array<string>;
    approvalStatus: string;
    savedQA: Array<QAPair>;
}
export interface FeeHeading {
    id: string;
    applicableMonths: Array<string>;
    name: string;
    description?: string;
    isActive: boolean;
}
export interface SubjectV2 {
    id: string;
    code?: string;
    name: string;
    hasParts: boolean;
    isOptional: boolean;
    teacherId?: string;
    maxMarks: bigint;
    parts: Array<SubjectPart>;
    passingMarks: bigint;
    classIds: Array<string>;
}
export interface StudentDiscount {
    id: string;
    remark?: string;
    studentId: string;
    createdAt: bigint;
    headingId: string;
    amount: bigint;
}
export interface FeeAuditLog {
    id: string;
    action: string;
    oldValue: string;
    studentId: string;
    newValue: string;
    adminName: string;
    paymentId: string;
    timestamp: bigint;
    adminId: string;
    fieldChanged: string;
}
export interface ExamConfig {
    id: string;
    weightage: number;
    subjectConfigs: Array<ExamSubjectConfig>;
    includeInCombined: boolean;
    createdAt: bigint;
    classId: string;
    sessionId: string;
    examName: string;
}
export interface OnlineExamSubmission {
    id: string;
    totalMarks: bigint;
    studentId: string;
    answers: Array<[string, bigint]>;
    submittedAt: bigint;
    score: bigint;
    timeTakenSecs: bigint;
    examId: string;
}
export interface DailySalesSummary {
    date: string;
    totalSales: bigint;
    totalAmount: number;
    itemsSold: bigint;
}
export interface AttendanceSummaryToday {
    totalStudents: bigint;
    totalStaff: bigint;
    presentStaff: bigint;
    presentStudents: bigint;
}
export interface AlumniRecord {
    id: string;
    fullName: string;
    graduationYear: string;
    photoUrl?: string;
    email?: string;
    currentCity?: string;
    mobile?: string;
    currentOccupation?: string;
    className: string;
}
export interface RestoreResult {
    errors: Array<BackupError>;
    successCount: bigint;
    message: string;
    recordCounts: RestoreStats;
    success: boolean;
    failCount: bigint;
    skippedCount: bigint;
    skippedCounts?: {
        examTimetables: bigint;
        students: bigint;
        other: bigint;
        inventory: bigint;
        feeCollections: bigint;
        classTimetables: bigint;
        staff: bigint;
        payrollRecords: bigint;
        attendance: bigint;
        feePlans: bigint;
    };
}
export interface FullPayrollRecord {
    id: string;
    status: string;
    month: string;
    incentives: number;
    staffName: string;
    staffId: string;
    dailyRate: number;
    createdAt: bigint;
    year: string;
    freeLeaves: bigint;
    netSalary: number;
    daysAbsent: bigint;
    deductionAmount: number;
    updatedAt: bigint;
    daysPresent: bigint;
    workingDays: bigint;
    basicSalary: number;
    deductibleDays: bigint;
}
export interface FeePaymentItem {
    month: string;
    headingId: string;
    amount: bigint;
}
export interface AppSettings {
    gpayEnabled: boolean;
    payuEnabled: boolean;
    whatsappApiKey?: string;
    whatsappApiUrl?: string;
    activeTheme: string;
    razorpayEnabled: boolean;
    upiId?: string;
    messageTemplates: Array<[string, string]>;
    dashboardBgUrl?: string;
}
export interface ModerationAction {
    id: string;
    action: ModerationActionType;
    actorName: string;
    actorId: string;
    timestamp: bigint;
    targetType: ModerationTargetType;
    targetId: string;
    reason: string;
}
export interface NotificationRow {
    id: string;
    title: string;
    notifType: string;
    createdAt: bigint;
    createdBy: string;
    isRead: boolean;
    targetClassLevel?: ClassLevel;
    targetStudentId?: string;
    message: string;
    targetRole?: string;
}
export interface GlobalPeriodConfig {
    startTime: string;
    endTime: string;
    isBreak: boolean;
    periodNumber: bigint;
    periodLabel: string;
}
export interface AttendanceRecord {
    id: string;
    status: AttendanceStatus;
    studentId: string;
    date: string;
    markedBy: string;
    sessionId: string;
    remarks?: string;
}
export interface FeeRegisterBalanceEntry {
    id: string;
    studentId: string;
    collectedBy: string;
    totalAmount: bigint;
    paymentDate: string;
    receiptNo: string;
    previousBalance: number;
}
export interface SchoolInfoRow {
    linkedin?: string;
    about: string;
    twitter?: string;
    instagram?: string;
    name: string;
    photoUrl?: string;
    email: string;
    website?: string;
    facebook?: string;
    address: string;
    youtube?: string;
    phone: string;
}
export interface ExamScheduleEntryRow {
    startTime: string;
    endTime: string;
    date: string;
    room?: string;
    subjectId: string;
    invigilatorId?: string;
}
export interface SyllabusContentRow {
    contentText: string;
    generatedQA: Array<QAPairRow>;
    approvedAt?: bigint;
    rejectionReason?: string;
    submittedAt?: bigint;
    chapterId: string;
    userProvidedQuestions: Array<string>;
    approvalStatus: string;
    savedQA: Array<QAPairRow>;
}
export interface SubjectRow {
    id: string;
    code: string;
    name: string;
    maxMarks: bigint;
    classLevel: ClassLevel;
    passingMarks: bigint;
}
export interface FeeHeadingRow {
    id: string;
    applicableMonths: Array<string>;
    name: string;
    description?: string;
    isActive: boolean;
}
export interface PickupPoint {
    id: string;
    timing: string;
    order: bigint;
    name: string;
    routeId: string;
    monthlyFare: number;
}
export interface UpiPaymentSubmission {
    status: string;
    studentId: string;
    submittedAt: string;
    utrNumber: string;
    amount: bigint;
    verifiedAt?: string;
    verifiedBy?: string;
}
export interface RoleModuleSettings {
    roleName: string;
    modules: Array<[string, boolean]>;
}
export interface PromotionPreviewItem {
    studentId: string;
    admNo: string;
    discountCount: bigint;
    fullName: string;
    oldBalance: number;
    hasTransport: boolean;
}
export interface ExpenseEntry__1 {
    id: string;
    receipt?: string;
    date: string;
    createdAt: bigint;
    createdBy: string;
    description: string;
    amount: bigint;
    headId: string;
}
export interface CellCopyOp {
    source: TimetableCellRef;
    target: TimetableCellRef;
}
export interface ExpenseStats {
    balance: number;
    totalIncome: number;
    totalExpense: number;
}
export interface CalendarStats {
    holidayCount: bigint;
    workingDays: bigint;
    sundayCount: bigint;
    totalDaysFromApril1: bigint;
}
export interface ExamCalendarEntry {
    id: string;
    endDate: string;
    date: string;
    createdAt: bigint;
    sessionId?: string;
    examName: string;
    className: string;
    startDate: string;
    eventType?: string;
}
export interface HomeworkEntry {
    id: string;
    attachmentUrl?: string;
    title: string;
    createdAt: bigint;
    createdBy: string;
    dueDate: string;
    description: string;
    sectionId?: string;
    subjectId: string;
    classLevel: ClassLevel;
}
export interface AuditLog {
    id: string;
    action: string;
    moduleName: string;
    userId: string;
    timestamp: bigint;
    details: string;
}
export interface AttendanceSystemSettings {
    qr: boolean;
    essl: boolean;
    face: boolean;
    rfid: boolean;
}
export interface FeeCollectionSummaryToday {
    rows: Array<FeePaymentRow>;
    totalAmount: bigint;
    studentCount: bigint;
}
export interface StaffPaymentSummaryEntry {
    status: string;
    month: string;
    netSalary?: number;
    amountPaid: number;
}
export interface PickupPointRow {
    id: string;
    timing: string;
    order: bigint;
    name: string;
    routeId: string;
    monthlyFare: number;
}
export interface CustomLink {
    url: string;
    linkLabel: string;
    order: bigint;
    isExternal: boolean;
}
export type AllRoleModuleSettings = Array<RoleModuleSettings>;
export interface StudentDiscountRow {
    id: string;
    remark?: string;
    studentId: string;
    createdAt: bigint;
    headingId: string;
    amount: bigint;
}
export interface SchoolInfo {
    linkedin?: string;
    about: string;
    twitter?: string;
    instagram?: string;
    name: string;
    photoUrl?: string;
    email: string;
    website?: string;
    facebook?: string;
    address: string;
    youtube?: string;
    phone: string;
}
export interface AcademicSession {
    id: string;
    endDate: string;
    sessionName: string;
    createdAt: bigint;
    isArchived: boolean;
    isActive: boolean;
    startDate: string;
}
export interface StaffAttBreakdown {
    staffList: Array<{
        status: string;
        staffId: string;
        name: string;
        inTime?: string;
        outTime?: string;
    }>;
    totalCount: bigint;
    presentCount: bigint;
}
export interface PromotionResult {
    errors: Array<string>;
    failed: bigint;
    promoted: bigint;
}
export interface Notice {
    id: bigint;
    title: string;
    postedBy: string;
    content: string;
    expiresAt?: bigint;
    createdAt: bigint;
    scope: NoticeScope;
    postedByRole: string;
}
export interface ExamResult {
    id: string;
    totalMarks: bigint;
    studentId: string;
    scores: Array<[string, bigint]>;
    rank?: bigint;
    examTimetableId: string;
    grade: string;
    remarks?: string;
    percentage: number;
}
export interface FeeReminderConfig {
    messageTemplate: string;
    gatewayUrl: string;
    enabled: boolean;
    daysBeforeReminders: Array<bigint>;
    apiKey: string;
    daysAfterReminders: Array<bigint>;
}
export interface PaidLeaveConfig {
    updatedAt: bigint;
    daysPerMonth: number;
}
export interface MonthlyFeeTotal {
    month: string;
    total: bigint;
    year: bigint;
}
export interface StaffPayoutRow {
    id: string;
    staffId: string;
    date: string;
    mode: string;
    createdAt: bigint;
    recordedBy: string;
    notes: string;
    amount: number;
}
export interface FeePlanRow {
    id: string;
    monthlyAmounts: Array<[string, bigint]>;
    sectionId?: string;
    session: string;
    classLevel: ClassLevel;
}
export interface CreatePromiseDateInput {
    studentId: string;
    studentName: string;
    note: string;
    createdBy: string;
    section: string;
    promisedDate: string;
    amount: bigint;
    className: string;
}
export interface StudentWithPickupPoint {
    student: Student;
    pickupPoint?: PickupPoint;
}
export interface SectionRow {
    id: string;
    sectionName: string;
    teacherId?: string;
    classLevel: ClassLevel;
    roomNo?: string;
}
export interface TeacherTimetable {
    id: string;
    teacherStaffId: string;
    generatedAt: bigint;
    teacherName: string;
    entries: Array<TeacherTimetableEntry>;
    sessionId: string;
}
export interface StaffPayout {
    id: string;
    staffId: string;
    date: string;
    mode: string;
    createdAt: bigint;
    recordedBy: string;
    notes: string;
    amount: number;
}
export interface PayrollRecord {
    id: string;
    status: PayrollStatus;
    month: string;
    staffId: string;
    generatedBy: string;
    presentDays: bigint;
    year: string;
    deductions: bigint;
    netSalary: bigint;
    totalDays: bigint;
    additions: bigint;
    paymentDate?: string;
    basicSalary: bigint;
}
export interface UserAccountRow {
    id: string;
    permissions: Array<string>;
    studentId?: string;
    username: string;
    staffId?: string;
    createdAt: bigint;
    role: string;
    fullName: string;
    isActive: boolean;
    sectionId?: string;
    classLevel?: ClassLevel;
    position?: string;
    principalId: string;
}
export type NoticeScope = {
    __kind__: "RouteWise";
    RouteWise: string;
} | {
    __kind__: "ClassSpecific";
    ClassSpecific: string;
} | {
    __kind__: "SchoolWide";
    SchoolWide: null;
};
export interface DemandRegisterEntry {
    studentId: string;
    admNo: string;
    studentName: string;
    section: string;
    totalDue: bigint;
    fatherName: string;
    oldBalance: bigint;
    duesPerHeading: Array<[string, string, bigint]>;
    phone: string;
    months: Array<string>;
    className: string;
}
export interface TeacherSubjectAssignment {
    id: string;
    sectionId?: string;
    session: string;
    subjectId: string;
    teacherId: string;
    classLevel: ClassLevel;
}
export interface PaginatedAuditLogs {
    total: bigint;
    logs: Array<AuditLog>;
    page: bigint;
    pageSize: bigint;
}
export interface ChatRoom {
    id: string;
    members: Array<string>;
    name: string;
    createdAt: bigint;
    createdBy: string;
    roomType: ChatRoomType;
}
export interface StudentAttendanceSummary {
    studentId: string;
    studentName: string;
    totalAbsent: bigint;
    totalLate: bigint;
    admissionNo: string;
    workingDays: bigint;
    totalPresent: bigint;
    percentage: number;
}
export interface RouteRow {
    id: string;
    driverMobile: string;
    routeName: string;
    routeNo: string;
    busNo: string;
    capacity: bigint;
    driverName: string;
}
export interface ExamResultV2 {
    id: string;
    subjectMarks: Array<SubjectMarkEntry>;
    examConfigId: string;
    studentId: string;
    overallGrade: string;
    rank?: bigint;
    classId: string;
    totalObtained: number;
    totalMax: number;
    savedAt: bigint;
    sessionId: string;
    overallPassed: boolean;
    examName: string;
    remarks?: string;
    percentage: number;
}
export interface IndexPageSection {
    id: string;
    title: string;
    order: bigint;
    sectionType: string;
    description: string;
    isVisible: boolean;
    imageFileId: string;
    textColor: string;
    bgColor: string;
}
export interface Holiday {
    id: string;
    endDate?: string;
    isRecurring: boolean;
    date: string;
    name: string;
    createdAt: bigint;
    description: string;
    sessionId: string;
}
export interface FeePlan {
    id: string;
    monthlyAmounts: Array<[string, bigint]>;
    sectionId?: string;
    session: string;
    classLevel: ClassLevel;
}
export interface BookIssue {
    id: string;
    issueDate: string;
    status: BookIssueStatus;
    studentId: string;
    fine: bigint;
    dueDate: string;
    bookId: string;
    returnDate?: string;
}
export interface TimetableCellRef {
    dayOfWeek: string;
    classId: string;
    periodNumber: bigint;
}
export enum AttendanceDevice {
    QR = "QR",
    Face = "Face",
    RFID = "RFID",
    ESSLBiometric = "ESSLBiometric"
}
export enum AttendanceStatus {
    Leave = "Leave",
    Present = "Present",
    Late = "Late",
    Absent = "Absent"
}
export enum BackupSchedule {
    never_ = "never",
    monthly = "monthly",
    daily = "daily",
    weekly = "weekly"
}
export enum BookIssueStatus {
    Overdue = "Overdue",
    Issued = "Issued",
    Returned = "Returned"
}
export enum ChatRoomType {
    General = "General",
    RouteGroup = "RouteGroup",
    ClassGroup = "ClassGroup",
    Direct = "Direct"
}
export enum CommentStatus {
    pending = "pending",
    approved = "approved",
    rejected = "rejected"
}
export enum ExpHeadType {
    Income = "Income",
    Expense = "Expense"
}
export enum GroupType {
    Section = "Section",
    Custom = "Custom",
    Route = "Route",
    Class = "Class"
}
export enum InvTxType {
    Sale = "Sale",
    Purchase = "Purchase",
    Adjustment = "Adjustment"
}
export enum LeaveStatus {
    Approved = "Approved",
    Rejected = "Rejected",
    Pending = "Pending"
}
export enum ModerationActionType {
    reject = "reject",
    approve = "approve",
    delete_ = "delete",
    unpublish = "unpublish"
}
export enum ModerationTargetType {
    post = "post",
    comment = "comment"
}
export enum PayrollMonthStatus {
    paid = "paid",
    unpaid = "unpaid",
    partial = "partial"
}
export enum PayrollStatus {
    Paid = "Paid",
    Pending = "Pending"
}
export enum PostStatus {
    pending = "pending",
    published = "published",
    unpublished = "unpublished",
    draft = "draft"
}
export enum PromClassLevel {
    LKG = "LKG",
    UKG = "UKG",
    Class10 = "Class10",
    Class11 = "Class11",
    Class12 = "Class12",
    Class1 = "Class1",
    Class2 = "Class2",
    Class3 = "Class3",
    Class4 = "Class4",
    Class5 = "Class5",
    Class6 = "Class6",
    Class7 = "Class7",
    Class8 = "Class8",
    Class9 = "Class9",
    PlayWay = "PlayWay"
}
export enum PromiseDateStatus {
    pending = "pending",
    fulfilled = "fulfilled",
    rescheduled = "rescheduled",
    overdue = "overdue"
}
export enum RegisterAttendanceStatus {
    Leave = "Leave",
    Present = "Present",
    Late = "Late",
    Holiday = "Holiday",
    Absent = "Absent"
}
export enum SenderType {
    Staff = "Staff",
    Student = "Student",
    Admin = "Admin"
}
export enum StaffStatus {
    Inactive = "Inactive",
    Active = "Active"
}
export enum StudentStatus {
    Discontinued = "Discontinued",
    Active = "Active",
    Graduated = "Graduated"
}
export enum UserRole {
    Driver = "Driver",
    Parent = "Parent",
    Teacher = "Teacher",
    Student = "Student",
    Admin = "Admin",
    Principal = "Principal",
    Librarian = "Librarian",
    Accountant = "Accountant"
}
export enum VirtualPlatform {
    Zoom = "Zoom",
    Other = "Other",
    GoogleMeet = "GoogleMeet"
}
export interface backendInterface {
    addAlumni(fullName: string, graduationYear: string, className: string, currentOccupation: string | null, currentCity: string | null, mobile: string | null, email: string | null, photoUrl: string | null): Promise<AlumniRecord>;
    addAuditLog(actorId: string, action: string, moduleName: string, details: string): Promise<void>;
    addAuditLogMain(userId: string, action: string, moduleName: string, details: string): Promise<AuditLog>;
    addBook(isbn: string, title: string, author: string, publisher: string | null, category: string, totalCopies: bigint, shelfLocation: string | null, photoUrl: string | null): Promise<Book>;
    addChapterContent(chapterId: string, contentText: string): Promise<void>;
    addEsslDevice(device: EsslDevice): Promise<{
        __kind__: "ok";
        ok: string;
    } | {
        __kind__: "err";
        err: string;
    }>;
    addExamDateToCalendar(examName: string, date: string, className: string, startDate: string, endDate: string): Promise<ExamCalendarEntry>;
    addExamDateToCalendarWithSession(examName: string, date: string, className: string, startDate: string, endDate: string, sessionId: string | null, eventType: string | null): Promise<ExamCalendarEntry>;
    addExpenseEntry(headId: string, amount: bigint, description: string, date: string, receipt: string | null, createdBy: string): Promise<ExpenseEntry__1>;
    addExpenseEntryV2(headId: string, amount: number, date: string, description: string, createdBy: string): Promise<ExpenseEntry>;
    addExpenseHead(name: string, headType: ExpHeadType, description: string | null): Promise<ExpenseHead__1>;
    addExpenseHeadV2(name: string, type: string, color: string): Promise<ExpenseHead>;
    addFeeHeading(name: string, description: string | null, applicableMonths: Array<string>): Promise<FeeHeading>;
    addHoliday(name: string, date: string, description: string, isRecurring: boolean, sessionId: string): Promise<Holiday>;
    /**
     * / Add a holiday with an explicit end date (multi-day range support).
     */
    addHolidayWithRange(name: string, date: string, endDate: string | null, description: string, isRecurring: boolean, sessionId: string): Promise<Holiday>;
    addHomework(classLevel: ClassLevel, sectionId: string | null, subjectId: string, title: string, description: string, dueDate: string, createdBy: string, attachmentUrl: string | null): Promise<HomeworkEntry>;
    addItem(name: string, category: string, store: string, unit: string, currentStock: bigint, minStock: bigint, purchasePrice: bigint, salePrice: bigint): Promise<InventoryItem>;
    /**
     * / Add or update an incentive for payroll purposes (alias wiring payroll incentive).
     */
    addPayrollIncentive(staffId: string, month: string, year: string, amount: number, reason: string): Promise<boolean>;
    addPickupPoint(routeId: string, name: string, timing: string, monthlyFare: number, order: bigint): Promise<PickupPoint>;
    addResult(studentId: string, examTimetableId: string, scores: Array<[string, bigint]>, totalMarks: bigint, percentage: number, grade: string, rank: bigint | null, remarks: string | null): Promise<ExamResult>;
    addRoute(routeName: string, routeNo: string, busNo: string, driverName: string, driverMobile: string, capacity: bigint): Promise<TransportRoute>;
    addStaff(employeeId: string, fullName: string, designation: string, department: string, mobile: string, email: string | null, address: string, dateOfJoining: string, salary: bigint, photoUrl: string | null, aadhaarNo: string | null, bankAccount: string | null, ifscCode: string | null): Promise<{
        __kind__: "ok";
        ok: Staff;
    } | {
        __kind__: "err";
        err: string;
    }>;
    addStaffIncentive(staffId: string, amount: number, reason: string, month: string, approvedBy: string): Promise<{
        __kind__: "ok";
        ok: string;
    } | {
        __kind__: "err";
        err: string;
    }>;
    addStaffLoan(staffId: string, principalAmount: number, monthlyDeduction: number, startMonth: string, notes: string): Promise<{
        __kind__: "ok";
        ok: string;
    } | {
        __kind__: "err";
        err: string;
    }>;
    addStaffPayout(staffId: string, amount: number, mode: string, date: string, notes: string, recordedBy: string): Promise<{
        __kind__: "ok";
        ok: string;
    } | {
        __kind__: "err";
        err: string;
    }>;
    addStudent(admNo: string, fullName: string, fatherName: string, motherName: string, fatherMobile: string, motherMobile: string | null, dateOfBirth: string, gender: string, currentAddress: string, permanentAddress: string, classLevel: ClassLevel, sectionId: string, session: string, photoUrl: string | null, bloodGroup: string | null, religion: string | null, category: string | null, aadhaarNo: string | null, transportRouteId: string | null, transportPickupPointId: string | null, busNo: string | null, mobile: string | null, srNo: string | null, penNo: string | null, apaarNo: string | null, prevSchool: string | null, admissionDate: string | null): Promise<{
        __kind__: "ok";
        ok: Student;
    } | {
        __kind__: "err";
        err: string;
    }>;
    addSubjectAssignment(staffId: string, subjectId: string, subjectName: string, minClass: string | null, maxClass: string | null, session: string): Promise<{
        __kind__: "ok";
        ok: SubjectAssignment;
    } | {
        __kind__: "err";
        err: string;
    }>;
    addTransaction(itemId: string, transactionType: InvTxType, quantity: bigint, unitPrice: bigint, totalAmount: bigint, date: string, remarks: string | null, createdBy: string, buyerAdmNo: string | null, buyerName: string | null, sellerName: string | null, receivedAmount: bigint | null, balanceAmount: bigint | null): Promise<InventoryTransaction>;
    /**
     * / Admin can change any user's password by their entity id.
     */
    adminUpdateUserPassword(userId: string, newPassword: string): Promise<boolean>;
    applyForLeave(staffId: string, staffName: string, startDate: string, endDate: string, reason: string): Promise<{
        __kind__: "ok";
        ok: bigint;
    } | {
        __kind__: "err";
        err: string;
    }>;
    /**
     * / A single part of a subject (e.g. English Part 1, English Part 2).
     * / Marks are assigned per-part but combined for the final result.
     */
    applyGlobalPeriodConfigToAll(forceAll: boolean): Promise<{
        __kind__: "ok";
        ok: string;
    } | {
        __kind__: "err";
        err: string;
    }>;
    approveChapter(chapterId: string): Promise<void>;
    approveChapterV2(chapterId: string): Promise<void>;
    approveLeave(leaveId: bigint): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    archiveSession(id: string): Promise<void>;
    assignSubject(teacherId: string, classLevel: ClassLevel, sectionId: string | null, subjectId: string, session: string): Promise<TeacherSubjectAssignment>;
    batchSaveClassTimetables(timetables: Array<ClassTimetable>): Promise<bigint>;
    bulkSaveExamMarks(examConfigId: string, classId: string, sessionId: string, entries: Array<{
        studentId: string;
        subjectName: string;
        marksObtained: number;
        subjectId: string;
        maxMarks: number;
        passingMarks: number;
    }>): Promise<{
        errors: bigint;
        saved: bigint;
    }>;
    calculateAndSavePayroll(staffId: string, month: bigint, year: bigint, baseSalary: bigint): Promise<StaffPayrollRecord>;
    /**
     * / Calculates the enhanced payroll for a staff member for a specific month.
     * / workingDays: total working days in that month (provided by caller / admin).
     */
    calculateEnhancedPayroll(staffId: string, month: string, workingDays: number): Promise<{
        __kind__: "ok";
        ok: EnhancedPayrollRecord;
    } | {
        __kind__: "err";
        err: string;
    }>;
    calculateGrade(marksObtained: number, maxMarks: number): Promise<string>;
    /**
     * / Calculate payroll for a staff member from attendance records.
     * / workingDays is derived from calculateWorkingDays (session start–end excluding Sundays and holidays).
     */
    calculateStaffPayroll(staffId: string, month: string, year: string, sessionId: string): Promise<{
        __kind__: "ok";
        ok: FullPayrollRecord;
    } | {
        __kind__: "err";
        err: string;
    }>;
    /**
     * / Count working days between two dates (inclusive), excluding Sundays and all stored holidays.
     */
    calculateWorkingDays(_sessionId: string, fromDate: string, toDate: string): Promise<bigint>;
    /**
     * / A user can change their own password by providing the current password.
     */
    changeMyPassword(oldPassword: string, newPassword: string): Promise<{
        ok: boolean;
        message: string;
    }>;
    changePassword(username: string, oldPassword: string, newPassword: string): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    checkAndSendFeeReminders(studentFeeData: Array<{
        studentId: string;
        studentName: string;
        parentPhone: string;
        dueDate: string;
        amountDue: bigint;
    }>): Promise<{
        skipped: bigint;
        sent: bigint;
    }>;
    checkPasswordStrength(password: string): Promise<PasswordStrengthResult>;
    checkPermission(userId: string, moduleId: string, action: string): Promise<boolean>;
    /**
     * / Admin confirms a payment by UTR number (for manual GPay / UPI bank transfers).
     */
    confirmPaymentByUtr(studentId: string, utrNumber: string, amount: number, collectedBy: string): Promise<{
        __kind__: "ok";
        ok: string;
    } | {
        __kind__: "err";
        err: string;
    }>;
    copyExamConfigToSession(fromSession: string, toSession: string): Promise<CopyResult>;
    copyFeePlanToSession(fromSession: string, toSession: string): Promise<CopyResult>;
    copyPasteEntireDay(sourceTimetableId: string, sourceDay: string, targetTimetableId: string, targetDay: string): Promise<boolean>;
    copyPasteTimetableCells(ops: Array<CellCopyOp>): Promise<bigint>;
    copyTimetableToSession(fromSession: string, toSession: string): Promise<CopyResult>;
    createChapter(subjectId: string, chapterNo: bigint, title: string, topics: Array<string>, classLevel: string): Promise<SyllabusChapter>;
    createChatRoom(name: string, roomType: ChatRoomType, members: Array<string>, createdBy: string): Promise<ChatRoom>;
    createClassTimetable(timetable: ClassTimetable): Promise<ClassTimetable>;
    createComment(postId: string, authorId: string, authorName: string, content: string): Promise<BlogComment>;
    createExamTimetable(examName: string, session: string, classLevel: ClassLevel, schedule: Array<ExamScheduleEntry>): Promise<ExamTimetable>;
    /**
     * / Returns a full snapshot of all stable storage as a BackupPayload.
     * / The frontend downloads this as a JSON file for safekeeping.
     */
    createFullBackup(): Promise<BackupPayload>;
    createNotification(title: string, message: string, targetRole: string | null, targetStudentId: string | null, targetClassLevel: ClassLevel | null, createdBy: string, notifType: string): Promise<Notification>;
    createOnlineExam(title: string, classLevel: ClassLevel, subjectId: string | null, durationMinutes: bigint, questions: Array<MCQQuestion>, startTime: string | null, endTime: string | null, createdBy: string): Promise<OnlineExam>;
    createOrUpdateUser(actorUsername: string, username: string, password: string, role: string, isActive: boolean, contactInfo: string | null): Promise<{
        __kind__: "ok";
        ok: bigint;
    } | {
        __kind__: "err";
        err: string;
    }>;
    createPost(title: string, content: string, authorId: string, authorName: string, authorRole: string): Promise<BlogPost>;
    createSection(classLevel: ClassLevel, sectionName: string, roomNo: string | null, teacherId: string | null): Promise<{
        __kind__: "ok";
        ok: Section;
    } | {
        __kind__: "err";
        err: string;
    }>;
    createSession(sessionName: string, startDate: string, endDate: string): Promise<AcademicSession>;
    createSmartExamTimetable(timetable: SmartExamTimetable): Promise<bigint>;
    createSubject(name: string, code: string, classLevel: ClassLevel, maxMarks: bigint, passingMarks: bigint): Promise<Subject>;
    createUser(principalId: string, username: string, fullName: string, role: string, position: string | null, classLevel: ClassLevel | null, sectionId: string | null, staffId: string | null, studentId: string | null, permissions: Array<string>): Promise<{
        __kind__: "ok";
        ok: UserAccount;
    } | {
        __kind__: "err";
        err: string;
    }>;
    deactivateStaff(id: string): Promise<void>;
    /**
     * / Permanently delete ALL student records — admin-only destructive operation.
     * / Clears the students map and all associated fee payments and attendance records.
     * / Permanently delete ALL student records in a specific session — admin-only destructive operation.
     * / Only deletes students belonging to the given session; other sessions are NOT affected.
     */
    deleteAllStudents(sessionId: string): Promise<void>;
    /**
     * / Permanently delete a student record.
     * / Delete all student records in a specific session only — leaves other sessions intact.
     */
    deleteAllStudentsInSession(sessionId: string): Promise<bigint>;
    deleteAlumni(id: string): Promise<void>;
    deleteBook(id: string): Promise<void>;
    deleteCertificateTemplate(id: string): Promise<boolean>;
    deleteChapter(id: string): Promise<void>;
    deleteClassTimetable(id: string): Promise<boolean>;
    deleteComment(id: string): Promise<boolean>;
    deleteEsslDevice(id: string): Promise<{
        __kind__: "ok";
        ok: string;
    } | {
        __kind__: "err";
        err: string;
    }>;
    deleteExamCalendarEntry(id: string): Promise<void>;
    deleteExamConfig(id: string): Promise<void>;
    deleteExamResult(id: string): Promise<void>;
    deleteExamTimetable(id: string): Promise<void>;
    deleteExpenseEntryV2(id: string): Promise<{
        __kind__: "ok";
        ok: string;
    } | {
        __kind__: "err";
        err: string;
    }>;
    deleteExpenseHeadV2(id: string): Promise<{
        __kind__: "ok";
        ok: string;
    } | {
        __kind__: "err";
        err: string;
    }>;
    deleteFeeHeading(id: string): Promise<void>;
    deleteHoliday(id: string): Promise<boolean>;
    deleteHomework(id: string): Promise<void>;
    deleteItem(id: string): Promise<void>;
    deleteNotice(id: bigint): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    deletePayment(id: string): Promise<void>;
    deletePickupPoint(id: string): Promise<void>;
    deletePost(actorId: string, id: string): Promise<boolean>;
    deletePromiseDate(id: string): Promise<boolean>;
    deleteRoute(id: string): Promise<void>;
    deleteSection(id: string): Promise<{
        __kind__: "ok";
        ok: boolean;
    } | {
        __kind__: "err";
        err: string;
    }>;
    deleteSmartExamTimetable(id: bigint): Promise<boolean>;
    deleteStaffIncentive(incentiveId: string): Promise<{
        __kind__: "ok";
        ok: string;
    } | {
        __kind__: "err";
        err: string;
    }>;
    deleteStaffPayout(payoutId: string): Promise<{
        __kind__: "ok";
        ok: string;
    } | {
        __kind__: "err";
        err: string;
    }>;
    /**
     * / Marks the student record for the given session as #Discontinued and removes
     * / fee payments and attendance records scoped to that session only.
     * / Records from other sessions are NOT affected.
     */
    deleteStudent(id: string, sessionId: string): Promise<void>;
    deleteSubject(id: string): Promise<void>;
    deleteSubjectAssignment(id: string): Promise<{
        __kind__: "ok";
        ok: string;
    } | {
        __kind__: "err";
        err: string;
    }>;
    discontinueStudent(id: string): Promise<void>;
    enrollStudentFace(studentId: string, admNo: string, enrolledBy: string, photoUrl: string | null, descriptorJson: string, date: string): Promise<{
        __kind__: "ok";
        ok: FaceEnrollmentRecord;
    } | {
        __kind__: "err";
        err: string;
    }>;
    /**
     * / Factory reset — clears ALL data collections and re-seeds defaults.
     * / School settings (name, address, logo) are preserved.
     * / Admin-only: callers must pass the admin password as a guard.
     */
    factoryReset(adminPassword: string): Promise<{
        __kind__: "ok";
        ok: string;
    } | {
        __kind__: "err";
        err: string;
    }>;
    /**
     * / Admin-callable: fix all user credentials to use correct format.
     * / Student = admNo + DOB(ddmmyyyy), Parent = mobileNo + psmkgs, Staff = email + mobile.
     * / Delegates to migrateUsernamePrefixes which re-registers all entities.
     */
    fixAllUserCredentials(): Promise<{
        fixed: bigint;
        skipped: bigint;
    }>;
    /**
     * / Returns a complete snapshot of ALL stable data as a BackupPayload.
     * / The frontend downloads this as a JSON file for offline backup.
     */
    fullBackup(): Promise<BackupPayload>;
    generateChapterQA(chapterId: string, contentText: string, userQuestions: Array<string>): Promise<Array<QAPair>>;
    generateClassTimetable(params: GenerateTimetableParams, assignments: Array<[string, string, string | null, string]>, staffData: Array<[string, string]>, subjectData: Array<[string, string]>): Promise<ClassTimetable>;
    generatePayroll(staffId: string, month: string, year: string, basicSalary: bigint, presentDays: bigint, totalDays: bigint, deductions: bigint, additions: bigint, generatedBy: string): Promise<PayrollRecord>;
    generateQAFromContent(contentText: string, userQuestions: Array<string>): Promise<Array<QAPair>>;
    generateSmartExamSchedule(params: GenerateScheduleParams): Promise<Array<SmartTimetableEntry>>;
    generateTeacherTimetable(sessionId: string): Promise<Array<TeacherTimetable>>;
    /**
     * / Academic calendar stats for a session: total days, sundays, holidays, working days.
     */
    getAcademicCalendarStats(sessionId: string): Promise<{
        sundays: bigint;
        holidays: bigint;
        totalDays: bigint;
        workingDays: bigint;
    }>;
    getAcademicPerformanceReport(studentId: string, sessionId: string): Promise<AcademicPerformanceReport>;
    getActiveSession(): Promise<AcademicSession | null>;
    /**
     * / Forced update call — always returns the active session ID, persisting any recovery.
     * / Use this on navigation/page-load to guarantee activeSessionId stays stable.
     */
    getActiveSessionForced(): Promise<string>;
    getActiveSessionId(): Promise<string>;
    getActiveSessionName(): Promise<string>;
    /**
     * / Safe query to get the active session — auto-recovers to most recent session
     * / if activeSessionId is empty or stale. Never returns null if any session exists.
     */
    getActiveSessionSafe(): Promise<AcademicSession | null>;
    /**
     * / Returns the count of active students in a given session.
     */
    getActiveStudentCountForSession(sessionId: string): Promise<bigint>;
    getActiveTemplate(printType: string): Promise<CertificateTemplate | null>;
    /**
     * / Returns all class levels with id and name for Syllabus & Q&A and similar screens.
     */
    getAllClassesForSyllabus(): Promise<Array<{
        id: string;
        name: string;
    }>>;
    getAllClassesWithSubjects(): Promise<Array<{
        subjects: Array<string>;
        classId: string;
    }>>;
    /**
     * / Returns unique class-level text labels that appear in any subjectClassMap entry.
     * / Used by Syllabus & Q&A, Exam Timetable, and Exam Config to list all classes
     * / that have at least one subject assigned.
     */
    getAllClassesWithSubjectsFromSubjects(): Promise<Array<string>>;
    getAllDeviceConfigs(): Promise<Array<DeviceConfig>>;
    getAllExamConfigs(sessionId: string): Promise<Array<ExamConfig>>;
    getAllFaceEnrollments(): Promise<Array<FaceEnrollmentRecord>>;
    /**
     * / Return ALL fee payments for a session, sorted by paymentDate descending.
     * / Powers the detailed fee register view (all collectors, all classes).
     */
    getAllFeePaymentsBySession(sessionId: string): Promise<Array<FeePayment>>;
    getAllNotices(): Promise<Array<Notice>>;
    getAllPayroll(): Promise<Array<PayrollRecord>>;
    getAllRoleModuleSettings(): Promise<AllRoleModuleSettings>;
    getAllStaffAttendanceByMonth(month: bigint, year: bigint): Promise<Array<StaffAttendanceRecord>>;
    getAllSubjectAssignments(): Promise<Array<SubjectAssignment>>;
    /**
     * / Returns all multi-class assignment maps (for bulk loading in the UI).
     */
    getAllSubjectClassMaps(): Promise<Array<SubjectClassMap>>;
    /**
     * / Returns a rich SubjectV2 list for ALL subjects (used by exam config, timetable, etc.).
     */
    getAllSubjectsV2(): Promise<Array<SubjectV2>>;
    /**
     * / Returns all UPI payment submissions (any status) — for admin full view.
     */
    getAllUpiPayments(): Promise<Array<UpiPaymentSubmission>>;
    getAllUsers(): Promise<Array<UserAccount>>;
    getAlumni(): Promise<Array<AlumniRecord>>;
    getAppUsers(): Promise<Array<AppUser>>;
    getAssignmentsByClass(classLevel: ClassLevel): Promise<Array<TeacherSubjectAssignment>>;
    getAssignmentsByTeacher(teacherId: string): Promise<Array<TeacherSubjectAssignment>>;
    getAttendanceBreakdown(date: string, session: string): Promise<Array<AttendanceBreakdownRow>>;
    getAttendanceByDate(date: string, _sectionId: string): Promise<Array<AttendanceRecord>>;
    /**
     * / Returns all attendance records for a given session, filtered by sessionId.
     * / If the session is found, further filters records whose date falls within
     * / the session's startDate..endDate range (dd/mm/yyyy, compared via yyyy-mm-dd key).
     */
    getAttendanceBySession(sessionId: string): Promise<Array<AttendanceRecord>>;
    getAttendanceByStudent(studentId: string): Promise<Array<AttendanceRecord>>;
    getAttendanceRegister(classId: string, sectionId: string, month: bigint, year: bigint, session: string): Promise<Array<AttendanceRegisterRow>>;
    getAttendanceSettings(): Promise<AttendanceSystemSettings>;
    getAttendanceSummary(_classLevel: ClassLevel, _sectionId: string, date: string): Promise<{
        present: bigint;
        late: bigint;
        leave: bigint;
        absent: bigint;
    }>;
    getAttendanceSummaryToday(date: string, session: string): Promise<AttendanceSummaryToday>;
    getAuditLogs(): Promise<Array<AuditLog>>;
    getAuditLogsByAction(action: string): Promise<Array<AuditLog>>;
    getAuditLogsByUser(userId: string): Promise<Array<AuditLog>>;
    getAuditLogsMain(moduleName: string | null, limit: bigint): Promise<Array<AuditLog>>;
    getAuditLogsPaginated(page: bigint, pageSize: bigint, filterAction: string | null, filterUserId: string | null, filterModuleName: string | null): Promise<PaginatedAuditLogs>;
    /**
     * / Returns all auto-created credentials so admin can see username/password/role.
     */
    getAutoCreatedCredentials(): Promise<Array<{
        username: string;
        userId: string;
        password: string;
        role: string;
    }>>;
    getBackupSettings(): Promise<BackupSettings>;
    getBooks(): Promise<Array<Book>>;
    getBusLocations(): Promise<Array<BusLocation>>;
    getCalendarExamEvents(sessionId: string | null): Promise<Array<ExamCalendarEntry>>;
    getCalendarStats(sessionStartDate: string, sessionEndDate: string): Promise<CalendarStats>;
    getCertificateTemplateById(id: string): Promise<CertificateTemplate | null>;
    getCertificateTemplates(): Promise<Array<CertificateTemplate>>;
    getChapterApprovalStatus(chapterId: string): Promise<{
        status: string;
        reason?: string;
    }>;
    getChapterContent(chapterId: string): Promise<SyllabusContent | null>;
    getChapters(subjectId: string): Promise<Array<SyllabusChapter>>;
    getChaptersBySubjectAndClass(subjectId: string, classId: string): Promise<Array<{
        title: string;
        chapterId: string;
        chapterNo: bigint;
        approvalStatus: string;
        completionPercent: bigint;
        topics: Array<string>;
        subjectId: string;
        classLevel: string;
    }>>;
    getChatRooms(memberId: string | null): Promise<Array<ChatRoom>>;
    getClassLinks(classLevelTag: string | null): Promise<Array<ClassLinks>>;
    /**
     * / Returns a summary of enrolled student counts per class and section for the given session.
     */
    getClassSectionSummary(sessionId: string): Promise<Array<{
        totalStudents: bigint;
        classLevel: ClassLevel;
        sections: Array<{
            sectionName: string;
            count: bigint;
            sectionId: string;
        }>;
        className: string;
    }>>;
    /**
     * / Returns all class levels with their assigned subjects as [{classId; className; subjects: [SubjectV2]}].
     * / Used by Exam Timetable, Syllabus & Q&A, and Exam Config to display ALL classes
     * / (not just LKG/UKG) with their assigned subjects.
     */
    getClassSubjectAssignments(): Promise<Array<{
        subjects: Array<SubjectV2>;
        classId: string;
        className: string;
    }>>;
    getClassTimetableById(id: string): Promise<ClassTimetable | null>;
    getClassTimetables(sessionId: string | null): Promise<Array<ClassTimetable>>;
    getCommentsForPost(postId: string): Promise<Array<BlogComment>>;
    /**
     * / Returns the auto-created credentials for a student or staff by entityId.
     * / Pass "par_<studentId>" to get the parent credentials for a student.
     */
    getCredentialByEntityId(entityId: string): Promise<{
        username: string;
        password: string;
        role: string;
    } | null>;
    getCustomStudentColumns(): Promise<Array<{
        key: string;
        columnLabel: string;
        fieldType: string;
    }>>;
    getDailyFeeBreakdown(date: string, sessionId: string): Promise<Array<FeePaymentRow>>;
    getDailySalesSummary(): Promise<Array<DailySalesSummary>>;
    /**
     * / Returns all KPIs needed by the dashboard widgets with REAL backend data.
     * / feesCollectedToday: sum of all non-deleted payments where paymentDate = today (dd/mm/yyyy).
     * / pendingFees: total outstanding = (sum of fee plans for each active student up to current month) - paid.
     * / todayAttendanceCount: distinct students marked present/late today (manual + device).
     * / monthlyFeeCollection: array of { month: Text; amount: Nat } for April-March of active session.
     */
    getDashboardKPIs(): Promise<{
        feesCollectedToday: bigint;
        totalStudents: bigint;
        todayAttendanceCount: bigint;
        totalStaff: bigint;
        pendingFees: bigint;
        monthlyFeeCollection: Array<{
            month: string;
            amount: bigint;
        }>;
    }>;
    getDashboardStats(): Promise<{
        feesCollectedMonth: bigint;
        feesCollectedToday: bigint;
        activeStudents: bigint;
        totalStudents: bigint;
        totalStaff: bigint;
    }>;
    getDashboardStatsV2(sessionId: string): Promise<DashboardStatsV2>;
    getDemandRegister(filter: DemandRegisterFilter): Promise<Array<DemandRegisterEntry>>;
    getDeviceAttendanceByDate(date: string): Promise<Array<DeviceAttendanceRecord>>;
    getDeviceAttendanceByDateAndType(date: string, deviceType: string): Promise<Array<DeviceAttendanceRecord>>;
    getDeviceAttendanceByStudent(studentId: bigint): Promise<Array<DeviceAttendanceRecord>>;
    getDeviceConfig(deviceType: string): Promise<DeviceConfig | null>;
    getDeviceSettings(): Promise<{
        backgroundAttendanceEnabled: boolean;
        activeDeviceId: string;
    }>;
    getDeviceSettingsAll(): Promise<Array<{
        ip: string;
        port: string;
        enabled: boolean;
        deviceId: string;
        deviceType: string;
    }>>;
    getDirectMessages(limit: bigint): Promise<Array<DirectMessage>>;
    getDirectMessagesByRecipient(toStudentId: string): Promise<Array<DirectMessage>>;
    /**
     * / Returns all discontinued students (across all sessions).
     */
    getDiscontinuedStudents(): Promise<Array<Student>>;
    getEnhancedPayroll(staffId: string, month: string): Promise<EnhancedPayrollRecord | null>;
    getEnhancedPayrollByMonth(month: string): Promise<Array<EnhancedPayrollRecord>>;
    /**
     * / Returns the count of enrolled (active) students in a class for a session.
     */
    getEnrolledCountByClass(cl: ClassLevel, sessionId: string): Promise<bigint>;
    /**
     * / Returns the count of enrolled (active) students in a section for a session.
     */
    getEnrolledCountBySection(sectionId: string, sessionId: string): Promise<bigint>;
    getEnrolledStudentIds(): Promise<Array<string>>;
    /**
     * / Returns all active students enrolled in a specific section for a session.
     */
    getEnrolledStudentsBySection(sessionId: string, sectionId: string): Promise<Array<Student>>;
    getEsslDevices(): Promise<Array<EsslDevice>>;
    /**
     * / Returns all exam calendar entries for a given sessionId, sorted by startDate ascending.
     * / Filters examCalendarStore by sessionId (exact match or null entries excluded).
     */
    getExamCalendarEntries(sessionId: string): Promise<Array<ExamCalendarEntry>>;
    getExamConfigs(sessionId: string, classId: string): Promise<Array<ExamConfig>>;
    /**
     * / Extended subject view returned by getSubjectsForClass / getSubjectsByMultipleClasses.
     * / classIds are section-IDs OR ClassLevel text keys assigned to this subject.
     * / Backward-compatible with Subject — all extra fields have defaults.
     */
    getExamDatesForCalendar(): Promise<Array<ExamCalendarEntry>>;
    getExamMarksByClass(examConfigId: string, classId: string): Promise<Array<ExamResultV2>>;
    getExamMarksForClass(examConfigId: string, classId: string): Promise<Array<ExamResultV2>>;
    getExamResultsByClass(classId: string, sessionId: string, examConfigId: string): Promise<Array<ExamResultV2>>;
    getExamResultsByExam(examConfigId: string): Promise<Array<ExamResultV2>>;
    getExamResultsByStudent(studentId: string, sessionId: string): Promise<Array<ExamResultV2>>;
    getExamSubmissions(examId: string): Promise<Array<OnlineExamSubmission>>;
    getExamTimetables(): Promise<Array<ExamTimetable>>;
    getExpandedHolidayDates(): Promise<Array<string>>;
    getExpenseEntries(headId: string | null): Promise<Array<ExpenseEntry__1>>;
    getExpenseEntriesV2(headId: string | null): Promise<Array<ExpenseEntry>>;
    getExpenseHeads(): Promise<Array<ExpenseHead__1>>;
    getExpenseHeadsV2(): Promise<Array<ExpenseHead>>;
    getExpenseStats(): Promise<ExpenseStats>;
    getFaceAttendanceByDate(date: string): Promise<Array<FaceEnrollmentRecord>>;
    getFaceEnrolledStudents(): Promise<Array<FaceEnrollmentRecord>>;
    /**
     * / Return fee audit logs. Filter by studentId or paymentId (both optional).
     */
    getFeeAuditLogs(studentIdFilter: string | null, paymentIdFilter: string | null): Promise<Array<FeeAuditLog>>;
    getFeeCollectionSummaryToday(sessionId: string): Promise<FeeCollectionSummaryToday>;
    getFeeHeadings(): Promise<Array<FeeHeading>>;
    getFeePaymentsByCollector(collectorId: string): Promise<Array<FeePaymentEntry>>;
    /**
     * / Return all payments for a student across all sessions (for receipt history).
     */
    getFeePaymentsByStudent(studentId: string): Promise<Array<FeePayment>>;
    getFeePlan(classLevel: ClassLevel, sectionId: string | null, session: string): Promise<FeePlan | null>;
    getFeePlans(): Promise<Array<FeePlan>>;
    /**
     * / Return all fee payments for a session enriched with student class/section data.
     * / Used by the Fee Register detailed view.
     */
    getFeeRegisterBySession(sessionId: string): Promise<Array<FeeRegisterEntry>>;
    getFeeRegisterByUser(): Promise<Array<[string, Array<FeePaymentEntry>]>>;
    getFeeRegisterWithBalance(sessionId: string): Promise<Array<FeeRegisterBalanceEntry>>;
    getFeeReminderConfig(): Promise<FeeReminderConfig | null>;
    getFeeReminderLogs(limit: bigint): Promise<Array<FeeReminderLog>>;
    getFeesByMonthReport(month: string): Promise<Array<{
        studentId: string;
        admNo: string;
        studentName: string;
        paidAmount: bigint;
    }>>;
    getFeesByMonthSummary(month: string): Promise<Array<{
        headingName: string;
        totalAmount: bigint;
        headingId: string;
    }>>;
    getGlobalPeriodConfig(): Promise<Array<GlobalPeriodConfig>>;
    getGroupMessages(groupId: string, limit: bigint): Promise<Array<ChatMessage__1>>;
    getGroupMessagesSince(groupId: string, since: bigint): Promise<Array<ChatMessage__1>>;
    getGroupsBySession(sessionId: string): Promise<Array<ChatGroup>>;
    /**
     * / Returns holidays for the given session.
     * / Pass "" or null to get all holidays.
     * / Holidays stored with sessionId="" are shown in every session (backwards compat).
     */
    getHolidays(sessionId: string | null): Promise<Array<Holiday>>;
    getHomework(classLevel: ClassLevel | null): Promise<Array<HomeworkEntry>>;
    getIndexPageConfig(): Promise<IndexPageConfig | null>;
    getIssuedBooks(): Promise<Array<BookIssue>>;
    getItems(): Promise<Array<InventoryItem>>;
    getLastReceiptNo(): Promise<bigint>;
    getLeaveApplications(): Promise<Array<StaffLeave>>;
    getLeavesByStaff(staffId: string): Promise<Array<StaffLeave>>;
    /**
     * / Returns legacy payroll records for a staff member.
     */
    getLegacyPayrollByStaff(staffId: string): Promise<Array<PayrollRecord>>;
    getLockedAccountsAdmin(actorUsername: string): Promise<Array<{
        username: string;
        failedAttempts: bigint;
        remainingSeconds: bigint;
    }>>;
    getLoginHints(): Promise<Array<{
        hint: string;
        role: string;
    }>>;
    getMessageTemplate(key: string): Promise<MessageTemplate | null>;
    getMessageTemplates(): Promise<Array<[string, string]>>;
    getMessages(roomId: string): Promise<Array<ChatMessage>>;
    getModuleEnabled(roleName: string, moduleName: string): Promise<boolean>;
    getMonthlyAttendanceSummary(classId: string, sectionId: string, month: bigint, year: bigint, session: string): Promise<Array<StudentAttendanceSummary>>;
    getMyGroups(): Promise<Array<ChatGroup>>;
    /**
     * / Returns the net payable fees for a student in a session:
     * / demand register fees (unpaid installments) + old year due amount.
     * / This gives the frontend one number for the total payment the student owes.
     */
    getNetPayableFees(studentId: string, sessionId: string): Promise<{
        demandFees: number;
        totalNetPayable: number;
        oldYearDue: number;
        pendingFees: number;
    }>;
    getNoticesForClass(classId: string): Promise<Array<Notice>>;
    getNoticesForScope(classId: string, routeId: string): Promise<Array<Notice>>;
    getNotifications(targetRole: string | null, targetStudentId: string | null): Promise<Array<Notification>>;
    /**
     * / Returns the total old-year dues for a student in a given session.
     * / Searches studentOldBalances for entries where studentId and sessionId match,
     * / then returns the largest (most recent) balance amount as a Nat.
     */
    getOldYearDuesByStudentAndSession(studentId: string, sessionId: string): Promise<bigint>;
    /**
     * / Returns all old year due records for a session with resolved section names and student names.
     */
    getOldYearDuesWithSections(sessionId: string): Promise<Array<{
        balance: StudentOldBalance;
        studentName: string;
        sectionName: string;
    }>>;
    getOnlineExam(id: string): Promise<OnlineExam | null>;
    getOnlineExams(): Promise<Array<OnlineExam>>;
    getOrCreateActiveSession(): Promise<AcademicSession | null>;
    getOverdueBooks(): Promise<Array<BookIssue>>;
    getPaginatedAuditLogs(page: bigint, pageSize: bigint, filterAction: string | null, filterUserId: string | null, filterModuleName: string | null): Promise<PaginatedAuditLogs>;
    getPaidLeaveConfig(): Promise<PaidLeaveConfig>;
    getPasswordPolicy(): Promise<PasswordPolicy>;
    getPaymentsByDate(date: string): Promise<Array<FeePayment>>;
    getPaymentsByMonth(month: string): Promise<Array<FeePayment>>;
    getPaymentsByStudent(studentId: string): Promise<Array<FeePayment>>;
    getPaymentsByStudentAndSession(studentId: string, sessionId: string): Promise<Array<FeePayment>>;
    getPayrollAttendanceData(staffId: string, month: bigint, year: bigint): Promise<{
        month: bigint;
        staffId: string;
        presentDays: bigint;
        year: bigint;
        absentDays: bigint;
        totalWorkingDays: bigint;
    }>;
    getPayrollByMonth(month: bigint, year: bigint): Promise<Array<StaffPayrollRecord>>;
    getPayrollByStaff(staffId: string): Promise<Array<PayrollRecord>>;
    getPayrollCalculation(staffId: string, staffName: string, staffSalary: bigint, month: bigint, year: bigint, workingDays: bigint): Promise<PayrollCalculation>;
    getPayrollHistory(staffId: string): Promise<Array<StaffPayrollRecord>>;
    getPendingLeaveApplications(): Promise<Array<StaffLeave>>;
    /**
     * / Returns all pending UPI payment submissions (for admin verification panel).
     */
    getPendingUpiPayments(): Promise<Array<UpiPaymentSubmission>>;
    /**
     * / Returns all pickup points for a route, sorted by order.
     */
    getPickupPoints(routeId: string): Promise<Array<PickupPoint>>;
    /**
     * / Alias — same as getPickupPoints; provided for frontend clarity.
     */
    getPickupPointsByRoute(routeId: string): Promise<Array<PickupPoint>>;
    getPost(id: string): Promise<BlogPost | null>;
    /**
     * / Return the student's old-balance from the session immediately prior to currentSession.
     * / Looks up studentOldBalances for any entry whose sessionId != currentSession belonging
     * / to this student; returns the most recently added one, or null if none.
     * / Collect Fees uses this to auto-populate the previous-session-due field.
     */
    getPreviousSessionBalance(studentId: string, currentSession: string): Promise<{
        previousYearDue: number;
        sessionId: string;
        amount: number;
    } | null>;
    getPromotionPreview(fromClass: PromClassLevel, fromSession: string): Promise<Array<PromotionPreviewItem>>;
    getPublishedChapters(subjectId: string, classLevel: string | null): Promise<Array<ChapterWithQA>>;
    getPublishedChaptersForStudent(classId: string, subjectId: string): Promise<Array<ChapterWithQA>>;
    getResultsByExam(examTimetableId: string): Promise<Array<ExamResult>>;
    getResultsByStudent(studentId: string): Promise<Array<ExamResult>>;
    getRoleModuleSettings(roleName: string): Promise<RoleModuleSettings>;
    getRolePermissions(): Promise<Array<RolePermissions>>;
    getRoutes(): Promise<Array<TransportRoute>>;
    getSchoolInfo(): Promise<SchoolInfo>;
    /**
     * / Returns the school's UPI ID (stored in appSettings.upiId).
     */
    getSchoolUpiId(): Promise<string | null>;
    getSchoolWideTimetable(sessionId: string | null): Promise<Array<[string, ClassTimetable]>>;
    getSchoolWorkingDays(): Promise<bigint>;
    getSections(): Promise<Array<Section>>;
    getSectionsByClass(cl: ClassLevel): Promise<Array<Section>>;
    getSessionById(sessionId: string): Promise<AcademicSession | null>;
    getSessions(): Promise<Array<AcademicSession>>;
    getSettings(): Promise<AppSettings>;
    getSmartExamTimetableById(id: bigint): Promise<SmartExamTimetable | null>;
    getSmartExamTimetables(sessionId: string | null): Promise<Array<SmartExamTimetable>>;
    getStaff(): Promise<Array<Staff>>;
    getStaffAttendanceBreakdown(date: string): Promise<StaffAttBreakdown>;
    getStaffAttendanceByDate(date: string): Promise<Array<StaffAttendanceRecord>>;
    getStaffAttendanceByDateAndType(date: string, deviceType: string): Promise<Array<StaffAttendanceRecord>>;
    getStaffAttendanceByMonth(staffId: string, month: bigint, year: bigint): Promise<Array<StaffAttendanceRecord>>;
    getStaffAttendanceByStaff(staffId: string): Promise<Array<StaffAttendanceRecord>>;
    getStaffById(id: string): Promise<Staff | null>;
    getStaffIncentives(staffId: string): Promise<Array<StaffIncentive>>;
    getStaffIncentivesByMonth(staffId: string, month: string): Promise<Array<StaffIncentive>>;
    getStaffLoans(staffId: string): Promise<Array<StaffLoan>>;
    /**
     * / Returns month-by-month payment summary for a staff member.
     * / netSalary is wrapped in ?Float — frontend hides amount for non-admin roles.
     */
    getStaffPaymentSummary(staffId: string): Promise<Array<StaffPaymentSummaryEntry>>;
    getStaffPayouts(staffId: string): Promise<Array<StaffPayout>>;
    getStaffPayoutsByMonth(staffId: string, month: string): Promise<Array<StaffPayout>>;
    getStaffSalary(staffId: string): Promise<number | null>;
    getStaffYearEndSummary(staffId: string, yearArg: string): Promise<StaffYearEndSummary>;
    /**
     * / Returns a monthly attendance breakdown for a student within a session.
     * / Groups attendance records by (month, year) extracted from the date field (dd/mm/yyyy).
     * / Counts Present/Absent/Late/Leave per group and computes attendance percentage.
     */
    getStudentAttendanceSummary(studentId: string, sessionId: string): Promise<{
        totalAbsent: bigint;
        totalLeave: bigint;
        monthlyBreakdown: Array<{
            month: bigint;
            halfDay: bigint;
            present: bigint;
            year: bigint;
            leave: bigint;
            absent: bigint;
            workingDays: bigint;
        }>;
        attendancePercent: number;
        totalWorkingDays: bigint;
        totalHalfDay: bigint;
        totalPresent: bigint;
    }>;
    getStudentBalanceSummary(studentId: string, sessionId: string): Promise<{
        previousYearDue: number;
        oldBalance: number;
    }>;
    /**
     * / Look up a student by admission number. Used by frontend to check duplicates before bulk import.
     */
    getStudentByAdmNo(admNo: string): Promise<Student | null>;
    /**
     * / Look up a student by admission number scoped to a specific session.
     * / Fees collection must use this to avoid showing promoted students in both
     * / old and new sessions simultaneously.
     */
    getStudentByAdmNoForSession(admNo: string, sessionId: string): Promise<Student | null>;
    getStudentById(id: string): Promise<Student | null>;
    getStudentCollectionData(studentId: string, sessionId: string): Promise<{
        previousYearDue: number;
        discountAmount: bigint;
        oldBalance: number;
        pendingMonths: Array<string>;
    }>;
    getStudentCount(): Promise<bigint>;
    getStudentCustomData(studentId: string): Promise<Array<[string, string]>>;
    getStudentDiscounts(studentId: string): Promise<Array<StudentDiscount>>;
    getStudentFaceEnrollment(studentId: string): Promise<FaceEnrollmentRecord | null>;
    getStudentFeeBalance(studentId: string, sessionId: string): Promise<{
        previousYearDue: number;
        oldBalance: number;
    }>;
    getStudentFeeCollectionData(studentId: string, sessionId: string): Promise<StudentFeeCollectionData>;
    /**
     * / Returns 0 until inventory per-student due tracking is wired.
     */
    getStudentInventoryDue(_studentId: string): Promise<bigint>;
    getStudentOldBalance(studentId: string, sessionId: string): Promise<StudentOldBalance | null>;
    /**
     * / Returns the old balance record for a student in a session, joined with the section name.
     */
    getStudentOldBalanceWithSection(studentId: string, sessionId: string): Promise<{
        balance: StudentOldBalance;
        sectionName: string;
    } | null>;
    getStudentOldBalances(studentId: string): Promise<Array<StudentOldBalance>>;
    /**
     * / Returns old-year due balances for a student from all sessions except the current active session.
     * / Used by Collect Fees to show the red "Old Year Dues" box with year-wise breakdown.
     */
    getStudentOldYearDues(studentId: string): Promise<Array<{
        sessionName: string;
        sessionId: string;
        amount: number;
    }>>;
    /**
     * / Returns old-year dues for a student scoped to a specific (current) session.
     * / The sessionId parameter is the CURRENT session the student is enrolled in.
     * / Old balances are stored with sessionId = the session the student was promoted INTO,
     * / so we filter bal.sessionId == sessionId to retrieve those carried-forward dues.
     */
    getStudentOldYearDuesBySession(studentId: string, sessionId: string): Promise<Array<{
        previousSessionId: string;
        amount: number;
        previousSessionName: string;
    }>>;
    /**
     * / Return the monthly transport fare for a student based on their assigned pickup point.
     * / Returns 0 if no pickup point is assigned or the pickup point is not found.
     */
    getStudentTransportFare(studentId: string): Promise<number>;
    getStudents(): Promise<Array<Student>>;
    getStudentsByClass(cl: ClassLevel): Promise<Array<Student>>;
    /**
     * / Returns all active students in a class for a given session.
     */
    getStudentsByClassAndSession(cl: ClassLevel, sessionId: string): Promise<Array<Student>>;
    getStudentsByFamily(mobile: string): Promise<Array<Student>>;
    /**
     * / Returns siblings (students sharing the same parent mobile) within a specific session.
     * / Use this to build family groups that are scoped to a single academic session,
     * / preventing promoted copies from forming phantom cross-session families.
     */
    getStudentsByFamilyAndSession(mobile: string, sessionId: string): Promise<Array<Student>>;
    /**
     * / Returns all active students assigned to a transport route for a session.
     */
    getStudentsByRoute(routeId: string, sessionId: string): Promise<Array<Student>>;
    /**
     * / Returns ALL student records for a given session (all statuses).
     * / Session-aware primary query — each session's data remains independent after promotion.
     */
    getStudentsForSession(sessionId: string): Promise<Array<Student>>;
    /**
     * / Returns all active students on a route with their pickup point details joined.
     * / Used for the route double-click page and fee collection (pickup point → monthly fare).
     */
    getStudentsWithPickupPointsByRoute(routeId: string, sessionId: string): Promise<Array<StudentWithPickupPoint>>;
    getSubjectAssignments(staffId: string): Promise<Array<SubjectAssignment>>;
    /**
     * / Returns the multi-class assignment for a subject.
     */
    getSubjectClassMap(subjectId: string): Promise<SubjectClassMap | null>;
    /**
     * / Returns the assigned class levels for a single subject (by subject ID).
     */
    getSubjectClassMapById(subjectId: string): Promise<Array<ClassLevel> | null>;
    /**
     * / Returns all multi-class assignment maps — alias used by frontend bulk loader.
     */
    getSubjectClassMapRecord(): Promise<Array<SubjectClassMap>>;
    getSubjects(): Promise<Array<Subject>>;
    getSubjectsByClass(cl: ClassLevel): Promise<Array<Subject>>;
    /**
     * / Returns all SubjectV2 records assigned to ANY of the given classIds (union, deduplicated).
     * / Used by exam timetable builder that spans multiple classes.
     */
    getSubjectsByMultipleClasses(classIds: Array<string>): Promise<Array<SubjectV2>>;
    /**
     * / Returns all SubjectV2 records assigned to a given classId.
     * / classId may be a sectionId, a ClassLevel label (e.g. "PlayWay", "LKG"), or a ClassLevel variant text.
     * / Falls back to returning ALL subjects if classId cannot be resolved — ensures exam timetable always has subjects.
     */
    getSubjectsForClass(classId: string): Promise<Array<SubjectV2>>;
    /**
     * / Returns SubjectV2 records for a ClassLevel variant directly (used by exam timetable).
     * / This avoids any text-based ClassLevel resolution and directly matches the stored classLevel.
     */
    getSubjectsForClassLevel(cl: ClassLevel): Promise<Array<SubjectV2>>;
    getSubmissions(homeworkId: string): Promise<Array<HomeworkSubmission>>;
    getSyllabusContent(chapterId: string): Promise<SyllabusContent | null>;
    getSyllabusSubjectsByClass(classId: string): Promise<Array<string>>;
    /**
     * / Returns record counts for the restore preview — frontend shows these before user confirms restore.
     */
    getSystemStats(): Promise<{
        students: bigint;
        inventory: bigint;
        attendanceRecords: bigint;
        feePayments: bigint;
        staff: bigint;
        feeHeadings: bigint;
        sessions: bigint;
        books: bigint;
        sections: bigint;
        routes: bigint;
        feePlans: bigint;
        payroll: bigint;
    }>;
    getTeacherTimetables(sessionId: string): Promise<Array<TeacherTimetable>>;
    getTemplatesByType(printType: string): Promise<Array<CertificateTemplate>>;
    getTotalDueByStudentAndSession(studentId: string, sessionId: string): Promise<{
        totalFees: bigint;
        totalPaid: bigint;
        totalDue: bigint;
    }>;
    getTotalWorkingDaysSummary(staffId: string, month: bigint, year: bigint): Promise<{
        totalAbsent: bigint;
        totalDays: bigint;
        totalPresent: bigint;
    }>;
    getTransactions(itemId: string | null): Promise<Array<InventoryTransaction>>;
    getTransactionsByDate(date: string): Promise<Array<{
        id: string;
        itemId: string;
        balanceAmount: bigint;
        transactionType: InvTxType;
        date: string;
        createdBy: string;
        receivedAmount: bigint;
        sellerName: string;
        totalAmount: bigint;
        quantity: bigint;
        buyerAdmNo: string;
        buyerName: string;
        unitPrice: bigint;
        remarks?: string;
    }>>;
    getTransportSettings(): Promise<{
        googleMapsApiKey: string;
    }>;
    getUnreadCount(targetRole: string | null): Promise<bigint>;
    /**
     * / Returns upcoming exam events from the academic calendar, filtered by sessionId,
     * / sorted by startDate ascending. Used on the student dashboard.
     */
    getUpcomingExamEvents(sessionId: string): Promise<Array<ExamCalendarEntry>>;
    /**
     * / Returns all UPI payment submissions for a specific student.
     */
    getUpiPaymentsByStudent(studentId: string): Promise<Array<UpiPaymentSubmission>>;
    getUser(userId: string): Promise<UserAccount | null>;
    getUserByPrincipal(principalId: string): Promise<UserAccount | null>;
    getUserPermissions(userId: string): Promise<Array<ModulePermission>>;
    getUsers(): Promise<Array<UserAccount>>;
    getVirtualClasses(classLevel: ClassLevel | null): Promise<Array<VirtualClass>>;
    /**
     * / Records a GPay payment confirmation (called after frontend polls for status
     * / or receives a callback). Marks the submission as confirmed.
     */
    handleGPayCallback(transactionId: string, studentId: string, status: string, utrNo: string, amount: number): Promise<{
        __kind__: "ok";
        ok: string;
    } | {
        __kind__: "err";
        err: string;
    }>;
    importExamMarksFromData(examConfigId: string, marksData: Array<{
        studentId: string;
        marksObtained: number;
        subjectId: string;
    }>): Promise<{
        errors: bigint;
        saved: bigint;
    }>;
    initChatGroupsForSession(sessionId: string): Promise<bigint>;
    /**
     * / Generates a UPI deep-link for GPay / any UPI app.
     * / Returns: upi://pay?pa=UPIID&pn=SCHOOLNAME&am=AMOUNT&cu=INR&tn=FeePayment
     */
    initiateGPayPayment(studentId: string, amount: number, _mobileNo: string): Promise<{
        __kind__: "ok";
        ok: string;
    } | {
        __kind__: "err";
        err: string;
    }>;
    isFaceEnrolled(studentId: string): Promise<boolean>;
    isStaffOnLeave(staffId: string, date: string): Promise<boolean>;
    issueBook(bookId: string, studentId: string, issueDate: string, dueDate: string): Promise<BookIssue>;
    listComments(): Promise<Array<BlogComment>>;
    listMessageTemplates(): Promise<Array<MessageTemplate>>;
    listModerationActions(): Promise<Array<ModerationAction>>;
    listOverduePromiseDates(today: string): Promise<Array<PromiseDate>>;
    listPosts(): Promise<Array<BlogPost>>;
    listPostsByAuthor(authorId: string): Promise<Array<BlogPost>>;
    listPromiseDates(statusFilter: string): Promise<Array<PromiseDate>>;
    lockPayrollMonth(staffId: string, month: bigint, year: bigint): Promise<StaffPayrollRecord | null>;
    loginUser(username: string, password: string): Promise<LoginResult>;
    /**
     * / Primary login endpoint — performs lazy account creation for Student/Parent/Staff.
     * / Student: username=admNo, password=DOB as ddmmyyyy; Parent: username=mobileNo, password=psmkgs;
     * / Admin: username=admin, password=Admin@123.
     */
    loginUserMain(username: string, password: string): Promise<{
        __kind__: "ok";
        ok: {
            username: string;
            userId: bigint;
            role: string;
        };
    } | {
        __kind__: "err";
        err: string;
    } | {
        __kind__: "locked";
        locked: {
            message: string;
            remainingSeconds: bigint;
        };
    }>;
    /**
     * / Login with lazy auto-create: if the AppUser record doesn't exist yet,
     * / Login with lazy auto-create: if the AppUser record doesn't exist yet,
     * / look up the student/parent/staff entity and create the account on-the-fly.
     * / Rule: Student username=admNo, password=DOB ddmmyyyy; Parent username=fatherMobile, password=psmkgs;
     * /        Staff username=email (lower), password=mobile.
     */
    loginUserWithLookup(username: string, password: string): Promise<{
        __kind__: "ok";
        ok: {
            username: string;
            userId: bigint;
            role: string;
        };
    } | {
        __kind__: "err";
        err: string;
    } | {
        __kind__: "locked";
        locked: {
            message: string;
            remainingSeconds: bigint;
        };
    }>;
    markAttendance(classLevel: ClassLevel, sectionId: string, date: string, markedBy: string, records: Array<{
        status: AttendanceStatus;
        studentId: string;
        remarks?: string;
    }>): Promise<void>;
    markAttendanceFromQR(admNo: string, timestamp: bigint, date: string, studentId: bigint, studentName: string, classLevel: ClassLevel, section: string): Promise<bigint>;
    markChatMessageRead(groupId: string, userId: string, messageId: bigint): Promise<boolean>;
    markDeviceOut(recordId: bigint, outTime: string): Promise<boolean>;
    markFaceAttendance(studentId: string, studentName: string, classLevel: string, section: string, date: string, time: string, confidence: number): Promise<{
        __kind__: "ok";
        ok: string;
    } | {
        __kind__: "err";
        err: string;
    }>;
    markNotificationRead(id: string): Promise<void>;
    markStaffAttendanceOut(recordId: bigint, outTime: string): Promise<boolean>;
    /**
     * / Alias for migrateUsernamePrefixes — same comprehensive credential migration.
     */
    migrateUserCredentials(): Promise<{
        fixed: bigint;
        skipped: bigint;
    }>;
    /**
     * / Migrate legacy username prefixes: converts "stu{admNo}" -> "admNo" and "par{mobile4}" -> full mobile in appUsers.
     * / Call once after upgrading from a version that used prefixed usernames.
     */
    migrateUsernamePrefixes(): Promise<{
        fixed: bigint;
        skipped: bigint;
    }>;
    /**
     * / Alias: migrateUsernames is the frontend-facing name for the prefix migration.
     */
    migrateUsernames(): Promise<{
        fixed: bigint;
        skipped: bigint;
    }>;
    moderateComment(commentId: string, action: ModerationActionType, actorId: string, actorName: string, reason: string): Promise<BlogComment | null>;
    moderatePost(postId: string, action: ModerationActionType, actorId: string, actorName: string, reason: string): Promise<BlogPost | null>;
    postNotice(title: string, content: string, scopeType: string, scopeValue: string, postedBy: string, postedByRole: string, expiresAt: bigint | null): Promise<{
        __kind__: "ok";
        ok: bigint;
    } | {
        __kind__: "err";
        err: string;
    }>;
    processMonthEndLeaveDeductions(month: bigint, year: bigint): Promise<Array<PayrollLeaveDeduction>>;
    promoteAllClasses(fromSession: string, toSession: string): Promise<PromotionAllResult>;
    promoteBulkStudents(fromClass: PromClassLevel, fromSession: string, newSession: string, targetSection: string | null): Promise<PromotionResult>;
    pushActivityEntry(actionType: string, description: string, userName: string): Promise<void>;
    /**
     * / Update only the lastBackupTimestamp (called after a successful backup export).
     */
    recordBackupTimestamp(timestampMs: bigint): Promise<void>;
    recordDeviceAttendance(rec: DeviceAttendanceRecord): Promise<bigint>;
    /**
     * / Alias kept for backward compat — recordPayment is the canonical name.
     * / Accepts `collectedBy` field name (same as createdBy internally).
     */
    recordFeePayment(studentId: string, sessionId: string, paymentDate: string, items: Array<FeePaymentItem>, otherFee: OtherFee | null, totalDue: bigint, totalAmount: bigint, _balance: bigint, collectedBy: string, paymentMode: string, upiRef: string | null, remarks: string | null, lateFees: bigint, discountTotal: bigint, balanceCarriedForward: number): Promise<FeePayment>;
    recordPayment(studentId: string, sessionId: string, paymentDate: string, items: Array<FeePaymentItem>, otherFee: OtherFee | null, totalDue: bigint, totalAmount: bigint, paymentMode: string, upiRef: string | null, remarks: string | null, createdBy: string, lateFees: bigint | null, discountTotal: bigint | null, balanceCarriedForward: number | null): Promise<FeePayment>;
    /**
     * / Extended recordPayment that also reduces the student's previousYearDue
     * / by the portion paid toward it in this collection.
     * / `sessionDue`          — the current-session fees portion of totalDue (excludes old balance and pyd rows).
     * / `previousYearDuePaid` — how much of this payment was applied to the previousYearDue row.
     */
    recordPaymentFull(studentId: string, sessionId: string, paymentDate: string, items: Array<FeePaymentItem>, otherFee: OtherFee | null, totalDue: bigint, totalAmount: bigint, _sessionDue: bigint, previousYearDuePaid: number, paymentMode: string, upiRef: string | null, remarks: string | null, createdBy: string, lateFees: bigint, discountTotal: bigint, balanceCarriedForward: number): Promise<FeePayment>;
    recordPayrollPayout(staffId: string, month: bigint, year: bigint, amount: bigint, baseSalary: bigint): Promise<StaffPayrollRecord | null>;
    recordStaffAttendance(staffId: string, staffName: string, date: string, month: bigint, year: bigint, deviceType: string, inTime: string): Promise<bigint>;
    refreshOverduePromiseDates(today: string): Promise<bigint>;
    registerParentUser(studentId: string, mobileNumber: string): Promise<bigint>;
    registerStaffUser(staffId: string, email: string, mobile: string, role: UserRole): Promise<bigint>;
    registerStudentUser(studentId: string, admNo: string, dobDdMmYyyy: string): Promise<bigint>;
    rejectChapter(chapterId: string, reason: string): Promise<void>;
    rejectChapterV2(chapterId: string, reason: string): Promise<void>;
    rejectLeave(leaveId: bigint): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    removeAssignment(id: string): Promise<void>;
    removeStudentDiscount(id: string): Promise<void>;
    reschedulePromiseDate(id: string, newDate: string, reason: string): Promise<{
        __kind__: "ok";
        ok: PromiseDate;
    } | {
        __kind__: "err";
        err: string;
    }>;
    resetAdminPassword(actorUsername: string): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    resetUserPassword(username: string, newPassword: string): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    resetUserPasswordAdmin(actorUsername: string, targetUsername: string, newPassword: string): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    /**
     * / Reset a user's password back to the role-appropriate default.
     * / Student: DOB (ddmmyyyy), Parent: psmkgs, Staff/others: mobile number.
     */
    resetUserToDefaultPassword(userId: string, role: string, dob: string, mobile: string): Promise<boolean>;
    /**
     * / Merge-restores all entities from a backup payload.
     * / Strategy: if ID exists → overwrite, if not → insert.  No data is deleted.
     * / Validates required fields before each write; skips invalid records and
     * / collects per-entity errors.  Continues even when one entity type fails.
     */
    restoreFromBackup(payload: BackupPayload): Promise<RestoreResult>;
    returnBook(issueId: string, returnDate: string, fine: bigint): Promise<void>;
    revokeFaceEnrollment(studentId: string): Promise<{
        __kind__: "ok";
        ok: string;
    } | {
        __kind__: "err";
        err: string;
    }>;
    revokeStudentFaceEnrollment(studentId: string): Promise<{
        __kind__: "ok";
        ok: string;
    } | {
        __kind__: "err";
        err: string;
    }>;
    saveAttendanceSettings(settings: AttendanceSystemSettings): Promise<void>;
    saveBackupSettings(settings: BackupSettings): Promise<void>;
    saveCertificateTemplate(id: string, name: string, printType: string, elementsJson: string, backgroundImageUrl: string | null, isActive: boolean, isBuiltIn: boolean): Promise<CertificateTemplate>;
    saveChapterQA(chapterId: string, qas: Array<QAPair>, userQuestions: Array<string>): Promise<void>;
    saveClassLinks(links: Array<ClassLinks>): Promise<bigint>;
    saveCustomStudentColumns(columns: Array<{
        key: string;
        columnLabel: string;
        fieldType: string;
    }>): Promise<void>;
    saveDeviceConfig(deviceType: string, config: {
        port?: bigint;
        usbPort?: string;
        deviceId?: string;
        ipAddress?: string;
    }): Promise<void>;
    saveDeviceSettings(deviceType: string, ip: string, port: string, deviceId: string, enabled: boolean): Promise<void>;
    saveExamConfig(examName: string, sessionId: string, classId: string, subjectConfigs: Array<ExamSubjectConfig>, includeInCombined: boolean, weightage: number): Promise<ExamConfig>;
    saveExamMarks(examConfigId: string, sessionId: string, classId: string, studentId: string, rawMarks: Array<{
        subjectName: string;
        marksObtained: number;
        subjectId: string;
        maxMarks: number;
        passingMarks: number;
    }>, rank: bigint | null, remarks: string | null): Promise<{
        __kind__: "ok";
        ok: ExamResultV2;
    } | {
        __kind__: "err";
        err: string;
    }>;
    saveFeeReminderConfig(gatewayUrl: string, apiKey: string, messageTemplate: string, enabled: boolean, daysBeforeReminders: Array<bigint>, daysAfterReminders: Array<bigint>): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    saveIndexPageConfig(config: IndexPageConfig): Promise<void>;
    saveMessageTemplate(template: MessageTemplate): Promise<MessageTemplate>;
    /**
     * / Save (persist) a full payroll record to stable storage.
     */
    savePayrollRecord(staffId: string, staffName: string, month: string, year: string, basicSalary: number, workingDays: bigint, daysPresent: bigint, incentives: number, status: string): Promise<boolean>;
    savePromiseDate(input: CreatePromiseDateInput): Promise<PromiseDate>;
    saveTeacherTimetables(timetables: Array<TeacherTimetable>): Promise<bigint>;
    saveTransportSettings(googleMapsApiKey: string): Promise<void>;
    scheduleVirtualClass(title: string, classLevel: ClassLevel, subjectId: string | null, platform: VirtualPlatform, meetingLink: string, scheduledAt: string, durationMinutes: bigint, createdBy: string): Promise<VirtualClass>;
    /**
     * / Search students by name or admNo scoped to a specific session.
     * / Used by Collect Fees search bar to prevent cross-session duplicates.
     */
    searchStudentsForSession(query: string, sessionId: string): Promise<Array<Student>>;
    sendDirectMessage(msg: DirectMessage): Promise<DirectMessage>;
    sendGroupMessage(groupId: string, senderName: string, senderType: string, content: string): Promise<bigint>;
    sendMessage(roomId: string, senderId: string, content: string, attachmentUrl: string | null): Promise<ChatMessage>;
    setActiveDevice(deviceId: string): Promise<void>;
    setActiveSession(id: string): Promise<void>;
    setActiveTemplate(templateId: string, printType: string): Promise<void>;
    setAppUserActive(actorUsername: string, username: string, isActive: boolean): Promise<boolean>;
    setBackgroundAttendance(enabled: boolean): Promise<void>;
    setBusActive(busId: string, isActive: boolean): Promise<void>;
    setChapterClassLevel(chapterId: string, classLevel: string): Promise<void>;
    setDefaultCertificateTemplate(id: string): Promise<void>;
    setFeePlan(classLevel: ClassLevel, sectionId: string | null, session: string, monthlyAmounts: Array<[string, bigint]>): Promise<FeePlan>;
    setGlobalPeriodConfig(configs: Array<GlobalPeriodConfig>): Promise<{
        __kind__: "ok";
        ok: string;
    } | {
        __kind__: "err";
        err: string;
    }>;
    setModuleEnabled(roleName: string, moduleName: string, enabled: boolean): Promise<void>;
    setPaidLeaveConfig(daysPerMonth: number): Promise<PaidLeaveConfig>;
    /**
     * / Sets the school's UPI ID (convenience wrapper around updateSettings).
     */
    setSchoolUpiId(upiId: string): Promise<void>;
    setSchoolWorkingDays(days: bigint): Promise<bigint>;
    setStudentDiscount(studentId: string, headingId: string, amount: bigint, remark: string | null): Promise<StudentDiscount>;
    setStudentOldBalance(studentId: string, sessionId: string, amount: number, previousYearDue: number | null): Promise<StudentOldBalance>;
    setStudentPreviousYearDue(studentId: string, sessionId: string, previousYearDue: number): Promise<StudentOldBalance>;
    /**
     * / Mark or unmark a subject as optional.
     */
    setSubjectOptional(subjectId: string, isOptional: boolean): Promise<{
        __kind__: "ok";
        ok: string;
    } | {
        __kind__: "err";
        err: string;
    }>;
    /**
     * / Assign a primary teacher to a subject (for display in timetable and subject list).
     */
    setSubjectTeacher(subjectId: string, teacherId: string | null): Promise<{
        __kind__: "ok";
        ok: string;
    } | {
        __kind__: "err";
        err: string;
    }>;
    setTemplateBackground(templateId: string, imageUrl: string): Promise<boolean>;
    submitChapterForApproval(chapterId: string): Promise<void>;
    submitChapterForApprovalV2(chapterId: string): Promise<void>;
    submitExam(examId: string, studentId: string, answers: Array<[string, bigint]>, timeTakenSecs: bigint): Promise<OnlineExamSubmission>;
    submitHomework(homeworkId: string, studentId: string, content: string | null, attachmentUrl: string | null): Promise<HomeworkSubmission>;
    /**
     * / Student or parent submits a UPI payment with UTR for admin verification.
     */
    submitUpiPayment(studentId: string, amount: bigint, utrNumber: string, submittedAt: string): Promise<{
        __kind__: "ok";
        ok: string;
    } | {
        __kind__: "err";
        err: string;
    }>;
    syncEsslAttendance(deviceId: string): Promise<{
        __kind__: "ok";
        ok: string;
    } | {
        __kind__: "err";
        err: string;
    }>;
    triggerFeeReminders(studentFeeData: Array<{
        studentId: string;
        studentName: string;
        parentPhone: string;
        dueDate: string;
        amountDue: bigint;
    }>): Promise<{
        skipped: bigint;
        sent: bigint;
    }>;
    unlockAccountAdmin(actorUsername: string, targetUsername: string): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    updateAlumni(id: string, fullName: string, graduationYear: string, className: string, currentOccupation: string | null, currentCity: string | null, mobile: string | null, email: string | null, photoUrl: string | null): Promise<void>;
    updateBook(id: string, isbn: string, title: string, author: string, publisher: string | null, category: string, totalCopies: bigint, shelfLocation: string | null, photoUrl: string | null): Promise<void>;
    updateBusLocation(busId: string, routeId: string, latitude: number, longitude: number): Promise<void>;
    updateChapterProgress(id: string, completionPercent: bigint): Promise<void>;
    updateClassTimetable(id: string, timetable: ClassTimetable): Promise<boolean>;
    updateExamTimetable(id: string, examName: string, session: string, classLevel: ClassLevel, schedule: Array<ExamScheduleEntry>): Promise<void>;
    updateExpenseEntryV2(id: string, headId: string, amount: number, date: string, description: string): Promise<{
        __kind__: "ok";
        ok: string;
    } | {
        __kind__: "err";
        err: string;
    }>;
    updateExpenseHead(id: string, name: string, headType: ExpHeadType, description: string | null): Promise<void>;
    updateExpenseHeadV2(id: string, name: string, type: string, color: string): Promise<{
        __kind__: "ok";
        ok: string;
    } | {
        __kind__: "err";
        err: string;
    }>;
    updateFeeHeading(id: string, name: string, description: string | null, isActive: boolean, applicableMonths: Array<string>): Promise<void>;
    /**
     * / Update editable fields on a fee payment and create an audit log entry for each changed field.
     */
    updateFeePayment(id: string, update: FeePaymentUpdate, adminId: string, adminName: string): Promise<boolean>;
    updateHoliday(id: string, name: string, date: string, description: string, isRecurring: boolean): Promise<boolean>;
    /**
     * / Update a holiday including its end date (multi-day range support).
     */
    updateHolidayWithRange(id: string, name: string, date: string, endDate: string | null, description: string, isRecurring: boolean): Promise<boolean>;
    updateHomework(id: string, title: string, description: string, dueDate: string, attachmentUrl: string | null): Promise<void>;
    updateItem(id: string, name: string, category: string, store: string, unit: string, currentStock: bigint, minStock: bigint, purchasePrice: bigint, salePrice: bigint): Promise<void>;
    updateLoanRepayment(loanId: string, amountPaid: number): Promise<{
        __kind__: "ok";
        ok: string;
    } | {
        __kind__: "err";
        err: string;
    }>;
    updateMessageDeliveryStatus(id: string, status: string): Promise<boolean>;
    updateMessageTemplate(key: string, template: string): Promise<void>;
    updateOnlineExam(id: string, title: string, classLevel: ClassLevel, subjectId: string | null, durationMinutes: bigint, questions: Array<MCQQuestion>, startTime: string | null, endTime: string | null, isActive: boolean): Promise<void>;
    updatePayment(id: string, paymentDate: string, items: Array<FeePaymentItem>, otherFee: OtherFee | null, totalAmount: bigint, paymentMode: string, upiRef: string | null, remarks: string | null): Promise<void>;
    updatePayrollStatus(id: string, status: PayrollStatus, paymentDate: string | null): Promise<void>;
    updatePermissions(id: string, permissions: Array<string>): Promise<void>;
    updatePickupPoint(id: string, name: string, timing: string, monthlyFare: number, order: bigint): Promise<void>;
    updatePost(actorId: string, id: string, title: string, content: string): Promise<BlogPost | null>;
    updatePromiseDateStatus(id: string, status: string): Promise<{
        __kind__: "ok";
        ok: PromiseDate;
    } | {
        __kind__: "err";
        err: string;
    }>;
    updateResult(id: string, scores: Array<[string, bigint]>, totalMarks: bigint, percentage: number, grade: string, rank: bigint | null, remarks: string | null): Promise<void>;
    updateRolePermissions(actorUsername: string, role: UserRole, permissions: Array<ModulePermission>): Promise<void>;
    updateRoute(id: string, routeName: string, routeNo: string, busNo: string, driverName: string, driverMobile: string, capacity: bigint): Promise<void>;
    updateSchoolInfo(info: SchoolInfo): Promise<void>;
    updateSection(id: string, classLevel: ClassLevel, sectionName: string, roomNo: string | null, teacherId: string | null): Promise<void>;
    updateSettings(s: AppSettings): Promise<void>;
    updateSmartExamTimetable(id: bigint, timetable: SmartExamTimetable): Promise<boolean>;
    updateStaff(id: string, employeeId: string, fullName: string, designation: string, department: string, mobile: string, email: string | null, address: string, dateOfJoining: string, salary: bigint, photoUrl: string | null, aadhaarNo: string | null, bankAccount: string | null, ifscCode: string | null): Promise<{
        __kind__: "ok";
        ok: string;
    } | {
        __kind__: "err";
        err: string;
    }>;
    updateStaffAttendanceRecord(recordId: bigint, inTime: string | null, outTime: string | null): Promise<boolean>;
    updateStaffSalary(staffId: string, basicSalary: bigint): Promise<{
        __kind__: "ok";
        ok: string;
    } | {
        __kind__: "err";
        err: string;
    }>;
    updateStudent(id: string, admNo: string, fullName: string, fatherName: string, motherName: string, fatherMobile: string, motherMobile: string | null, dateOfBirth: string, gender: string, currentAddress: string, permanentAddress: string, classLevel: ClassLevel, sectionId: string, session: string, photoUrl: string | null, bloodGroup: string | null, religion: string | null, category: string | null, aadhaarNo: string | null, transportRouteId: string | null, transportPickupPointId: string | null, busNo: string | null, mobile: string | null, srNo: string | null, penNo: string | null, apaarNo: string | null, prevSchool: string | null, admissionDate: string | null): Promise<void>;
    updateStudentCustomData(studentId: string, customData: Array<[string, string]>): Promise<void>;
    updateSubject(id: string, name: string, code: string, classLevel: ClassLevel, maxMarks: bigint, passingMarks: bigint): Promise<void>;
    updateSubjectAssignment(id: string, subjectId: string, subjectName: string, minClass: string | null, maxClass: string | null, session: string): Promise<{
        __kind__: "ok";
        ok: string;
    } | {
        __kind__: "err";
        err: string;
    }>;
    /**
     * / Update the list of classes this subject is assigned to (multi-class assignment).
     */
    updateSubjectClasses(id: string, classLevels: Array<ClassLevel>): Promise<SubjectClassMap | null>;
    /**
     * / Update the subject parts (for subjects like English with Part 1 + Part 2).
     * / Pass an empty array to clear parts.
     */
    updateSubjectParts(subjectId: string, parts: Array<SubjectPart>): Promise<{
        __kind__: "ok";
        ok: string;
    } | {
        __kind__: "err";
        err: string;
    }>;
    updateUser(id: string, username: string, fullName: string, role: string, position: string | null, classLevel: ClassLevel | null, sectionId: string | null, staffId: string | null, studentId: string | null, isActive: boolean): Promise<{
        __kind__: "ok";
        ok: string;
    } | {
        __kind__: "err";
        err: string;
    }>;
    updateVirtualClass(id: string, title: string, scheduledAt: string, meetingLink: string, durationMinutes: bigint, isCompleted: boolean): Promise<void>;
    /**
     * / Admin verifies a UPI payment and records it as a fee payment.
     */
    verifyUpiPayment(utrNumber: string, verifiedBy: string, verifiedAt: string): Promise<{
        __kind__: "ok";
        ok: string;
    } | {
        __kind__: "err";
        err: string;
    }>;
}
