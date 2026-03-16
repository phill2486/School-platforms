# Design Document: User Management System

## Overview

The User Management System provides comprehensive user administration capabilities for the school platform admin dashboard. It enables super admins to create and manage schools, school administrators, and editors while maintaining proper role-based access control and school context isolation. The system integrates seamlessly with the existing NextAuth.js authentication infrastructure and MySQL database schema.

## Architecture

The system follows a multi-layered architecture with clear separation of concerns:

```mermaid
graph TD
    A[Admin Dashboard UI] --> B[API Routes Layer]
    B --> C[RBAC Middleware]
    C --> D[Business Logic Layer]
    D --> E[Repository Layer]
    E --> F[Database Layer]
    
    G[NextAuth.js] --> C
    H[Session Management] --> C
    
    subgraph "User Management Components"
        I[School Management]
        J[User Management]
        K[Role Assignment]
    end
    
    A --> I
    A --> J
    A --> K
```

## Main Algorithm/Workflow

```mermaid
sequenceDiagram
    participant SA as Super Admin
    participant UI as Admin Dashboard
    participant API as API Routes
    participant RBAC as RBAC System
    participant DB as Database
    
    SA->>UI: Access User Management
    UI->>API: GET /api/admin/users
    API->>RBAC: Verify super_admin role
    RBAC->>DB: Query users with school context
    DB-->>RBAC: Return filtered users
    RBAC-->>API: Return authorized data
    API-->>UI: Return user list
    UI-->>SA: Display user management interface
    
    SA->>UI: Create new school
    UI->>API: POST /api/admin/schools
    API->>RBAC: Verify MANAGE_ALL_SCHOOLS permission
    RBAC->>DB: Create school record
    DB-->>API: Return school ID
    API-->>UI: Return success response
    
    SA->>UI: Create school admin
    UI->>API: POST /api/admin/users
    API->>RBAC: Verify MANAGE_USERS permission
    RBAC->>DB: Create user with school_admin role
    DB-->>API: Return user ID
    API-->>UI: Return success response
```

## Components and Interfaces

### Component 1: SchoolManagementComponent

**Purpose**: Handles school creation, editing, and management for super admins

**Interface**:
```typescript
interface SchoolManagementProps {
  currentUser: User;
  schools: School[];
  onSchoolCreate: (school: CreateSchool) => Promise<void>;
  onSchoolUpdate: (id: string, school: UpdateSchool) => Promise<void>;
  onSchoolDelete: (id: string) => Promise<void>;
}

interface SchoolFormData {
  name: string;
  type: "nursery" | "primary" | "secondary";
  city: string;
  theme_id: string;
  tagline: string;
  about: string;
  primary_color: string;
  secondary_color: string;
  email: string;
  phone: string;
  address: string;
}
```

**Responsibilities**:
- Render school creation and editing forms
- Validate school data before submission
- Handle school deletion with confirmation
- Display school list with search and filtering

### Component 2: UserManagementComponent

**Purpose**: Manages users (school admins and editors) within the system

**Interface**:
```typescript
interface UserManagementProps {
  currentUser: User;
  users: User[];
  schools: School[];
  onUserCreate: (user: CreateUser) => Promise<void>;
  onUserUpdate: (id: string, user: UpdateUser) => Promise<void>;
  onUserDeactivate: (id: string) => Promise<void>;
  onUserActivate: (id: string) => Promise<void>;
}

interface UserFormData {
  name: string;
  email: string;
  password?: string;
  role: "school_admin" | "editor";
  school_id: string;
}
```

**Responsibilities**:
- Display user list with role and school information
- Provide user creation and editing forms
- Handle user activation/deactivation
- Implement user search and filtering by school/role

### Component 3: RoleAssignmentComponent

**Purpose**: Manages role assignments and permissions for users

**Interface**:
```typescript
interface RoleAssignmentProps {
  user: User;
  availableRoles: UserRole[];
  onRoleChange: (userId: string, newRole: UserRole) => Promise<void>;
  permissions: Permission[];
}

interface RolePermissionMatrix {
  [role: string]: Permission[];
}
```

**Responsibilities**:
- Display current user roles and permissions
- Allow role changes with proper authorization
- Show permission matrix for different roles
- Validate role assignment constraints

## Data Models

### Model 1: User

```typescript
interface User {
  id: string;
  school_id: string;
  email: string;
  password_hash: string;
  role: "super_admin" | "school_admin" | "editor";
  name: string;
  is_active: boolean;
  created_at: Date;
  updated_at: Date;
}

interface CreateUser {
  school_id: string;
  email: string;
  password: string;
  role: "school_admin" | "editor";
  name: string;
}

interface UpdateUser {
  email?: string;
  role?: "school_admin" | "editor";
  name?: string;
  is_active?: boolean;
}
```

**Validation Rules**:
- Email must be unique per school (composite unique constraint)
- Password must meet security requirements (8+ chars, mixed case, numbers)
- Role must be valid enum value
- Name must be non-empty string

### Model 2: School

```typescript
interface School {
  id: string;
  name: string;
  type: "nursery" | "primary" | "secondary";
  city: string;
  theme_id: string;
  tagline: string;
  about: string;
  primary_color: string;
  secondary_color: string;
  logo: string;
  hero_image: string;
  email: string;
  phone: string;
  address: string;
  created_at: Date;
  updated_at: Date;
}

interface CreateSchool {
  id: string;
  name: string;
  type: "nursery" | "primary" | "secondary";
  city: string;
  theme_id: string;
  tagline: string;
  about: string;
  primary_color: string;
  secondary_color: string;
  logo: string;
  hero_image: string;
  email: string;
  phone: string;
  address: string;
}
```

**Validation Rules**:
- ID must be unique and follow naming convention
- Email must be valid email format
- Colors must be valid hex codes
- Phone must match valid phone number pattern

## Algorithmic Pseudocode

### Main User Management Algorithm

```pascal
ALGORITHM processUserManagement(action, userData, currentUser)
INPUT: action (create|update|delete), userData, currentUser
OUTPUT: result of type OperationResult

BEGIN
  ASSERT hasPermission(currentUser.role, "MANAGE_USERS") = true
  
  // Step 1: Validate user permissions and school context
  IF action = "create" THEN
    schoolContext ← requireSchoolContext(userData.school_id)
    ASSERT canManageSchool(currentUser, schoolContext) = true
  END IF
  
  // Step 2: Process based on action type
  MATCH action WITH
    | "create" → result ← createUserWorkflow(userData, currentUser)
    | "update" → result ← updateUserWorkflow(userData, currentUser)
    | "delete" → result ← deactivateUserWorkflow(userData.id, currentUser)
  END MATCH
  
  // Step 3: Audit log the operation
  auditLog ← createAuditEntry(action, userData, currentUser, result)
  logOperation(auditLog)
  
  ASSERT result.isValid() AND result.isComplete()
  
  RETURN result
END
```

**Preconditions**:
- currentUser is authenticated and has valid session
- currentUser has MANAGE_USERS permission
- userData is validated and well-formed
- Database connection is available

**Postconditions**:
- Operation is completed successfully or error is returned
- Audit log entry is created for the operation
- Database state is consistent
- User permissions are properly enforced

**Loop Invariants**: N/A (no loops in main algorithm)

### User Creation Algorithm

```pascal
ALGORITHM createUserWorkflow(userData, currentUser)
INPUT: userData of type CreateUser, currentUser of type User
OUTPUT: result of type CreateUserResult

BEGIN
  // Step 1: Validate input data
  ASSERT validateUserData(userData) = true
  ASSERT emailUniqueForSchool(userData.email, userData.school_id) = true
  
  // Step 2: Check permissions and school context
  IF currentUser.role ≠ "super_admin" THEN
    ASSERT userData.school_id = currentUser.school_id
  END IF
  
  // Step 3: Hash password securely
  passwordHash ← hashPassword(userData.password)
  ASSERT passwordHash ≠ null AND length(passwordHash) > 0
  
  // Step 4: Create user record
  userId ← generateUserId()
  userRecord ← {
    id: userId,
    school_id: userData.school_id,
    email: userData.email,
    password_hash: passwordHash,
    role: userData.role,
    name: userData.name,
    is_active: true
  }
  
  // Step 5: Insert into database with transaction
  BEGIN TRANSACTION
    insertedId ← UserRepository.create(userRecord)
    ASSERT insertedId = userId
  COMMIT TRANSACTION
  
  // Step 6: Return success result
  result ← {
    success: true,
    userId: insertedId,
    message: "User created successfully"
  }
  
  RETURN result
END
```

**Preconditions**:
- userData contains all required fields
- userData.email is valid email format
- userData.password meets security requirements
- userData.school_id exists in schools table
- currentUser has permission to create users

**Postconditions**:
- New user record is created in database
- Password is securely hashed and stored
- User is active by default
- Unique email constraint is maintained per school

**Loop Invariants**: N/A (no loops in algorithm)

### School Management Algorithm

```pascal
ALGORITHM processSchoolManagement(action, schoolData, currentUser)
INPUT: action (create|update|delete), schoolData, currentUser
OUTPUT: result of type OperationResult

BEGIN
  ASSERT currentUser.role = "super_admin"
  
  // Step 1: Validate school data
  IF action = "create" OR action = "update" THEN
    ASSERT validateSchoolData(schoolData) = true
  END IF
  
  // Step 2: Process based on action
  MATCH action WITH
    | "create" → 
        schoolId ← generateSchoolId(schoolData.type, schoolData.city)
        result ← SchoolRepository.create({...schoolData, id: schoolId})
    | "update" → 
        result ← SchoolRepository.update(schoolData.id, schoolData)
    | "delete" → 
        ASSERT hasNoActiveUsers(schoolData.id) = true
        result ← SchoolRepository.delete(schoolData.id)
  END MATCH
  
  RETURN result
END
```

**Preconditions**:
- currentUser has super_admin role
- schoolData is validated and complete
- For delete operations, school has no active users

**Postconditions**:
- School operation is completed successfully
- Database referential integrity is maintained
- School context isolation is preserved

**Loop Invariants**: N/A (no loops in algorithm)

## Key Functions with Formal Specifications

### Function 1: validateUserPermissions()

```typescript
function validateUserPermissions(
  currentUser: User, 
  targetAction: string, 
  targetResource: string
): boolean
```

**Preconditions:**
- `currentUser` is authenticated and has valid session
- `targetAction` is a valid action string
- `targetResource` is a valid resource identifier

**Postconditions:**
- Returns `true` if and only if user has permission for the action
- Returns `false` for any permission denial
- No side effects on user or system state

**Loop Invariants:** N/A (no loops in function)

### Function 2: enforceSchoolContext()

```typescript
function enforceSchoolContext(
  currentUser: User, 
  targetSchoolId: string
): string
```

**Preconditions:**
- `currentUser` is authenticated with valid school_id
- `targetSchoolId` is a valid school identifier

**Postconditions:**
- Returns `targetSchoolId` if access is allowed
- Throws error if cross-school access is denied
- Super admins can access any school
- Regular users restricted to their own school

**Loop Invariants:** N/A (no loops in function)

### Function 3: hashPassword()

```typescript
function hashPassword(plainPassword: string): Promise<string>
```

**Preconditions:**
- `plainPassword` is non-empty string
- `plainPassword` meets security requirements

**Postconditions:**
- Returns bcrypt hash of the password
- Hash is suitable for secure storage
- Original password cannot be recovered from hash
- Hash verification will work with bcrypt.compare()

**Loop Invariants:** N/A (no loops in function)

## Example Usage

```typescript
// Example 1: Super admin creates a new school
const schoolData: CreateSchool = {
  id: "primary_kampala_5",
  name: "Kampala Primary School 5",
  type: "primary",
  city: "Kampala",
  theme_id: "theme3",
  tagline: "Excellence in Education",
  about: "A leading primary school in Kampala",
  primary_color: "#1e40af",
  secondary_color: "#3b82f6",
  logo: "/images/schools/primary_kampala_5/logo.png",
  hero_image: "/images/schools/primary_kampala_5/hero.jpg",
  email: "info@kampalaprimary5.edu.ug",
  phone: "+256-700-123456",
  address: "123 Education Street, Kampala, Uganda"
};

const result = await processSchoolManagement("create", schoolData, currentUser);

// Example 2: Create school administrator
const userData: CreateUser = {
  school_id: "primary_kampala_5",
  email: "admin@kampalaprimary5.edu.ug",
  password: "SecurePass123!",
  role: "school_admin",
  name: "John Doe"
};

const userResult = await processUserManagement("create", userData, currentUser);

// Example 3: Role-based access control check
if (hasPermission(currentUser.role, "MANAGE_ALL_SCHOOLS")) {
  // Super admin can manage all schools
  const allSchools = await SchoolRepository.getAll();
} else {
  // Regular admin limited to their school
  const userSchool = await SchoolRepository.getById(currentUser.school_id);
}

// Example 4: School context enforcement
try {
  const schoolId = await enforceSchoolContext(currentUser, targetSchoolId);
  const users = await UserRepository.getBySchoolId(schoolId);
} catch (error) {
  // Handle cross-school access denial
  console.error("Access denied:", error.message);
}
```

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system-essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Property 1: School Creation and Management

*For any* valid school data provided by a super admin, the system should generate a unique school identifier, store all school information correctly, and enforce super admin role requirements for all school operations.

**Validates: Requirements 1.1, 1.2, 1.4**

### Property 2: School Deletion Protection

*For any* school that has active users, deletion attempts should be prevented regardless of the requesting user's role.

**Validates: Requirements 1.3**

### Property 3: User Role Assignment

*For any* user creation request by a super admin, the system should correctly assign the specified role (school_admin or editor) and associate the user with the specified school.

**Validates: Requirements 2.1, 2.2**

### Property 4: Email Uniqueness Within School Context

*For any* school, attempting to create users with duplicate email addresses should be rejected with a descriptive error message.

**Validates: Requirements 2.3, 7.4**

### Property 5: Password Security

*For any* user creation, the system should hash passwords using bcrypt with minimum 12 salt rounds, making the original password unrecoverable from the hash.

**Validates: Requirements 2.4**

### Property 6: School Context Isolation

*For any* school admin operation, the system should restrict all user management activities to the admin's own school context and prevent cross-school access.

**Validates: Requirements 3.1, 3.2, 3.3, 5.1, 5.2**

### Property 7: User Deactivation

*For any* valid user deactivation request by an authorized admin, the system should set the user's is_active flag to false.

**Validates: Requirements 3.4**

### Property 8: Privilege Escalation Prevention

*For any* school admin, attempts to create or modify super admin accounts should be prevented.

**Validates: Requirements 3.5**

### Property 9: Role-Based Access Control

*For any* user attempting any operation, the system should verify the user has the required permission for that action before allowing execution.

**Validates: Requirements 4.1, 4.2**

### Property 10: Role Change Effect

*For any* user whose role is changed, the new permission set should be applied immediately for all subsequent operations.

**Validates: Requirements 4.5**

### Property 11: Super Admin Universal Access

*For any* super admin user, the system should allow access to all school contexts and operations without restriction.

**Validates: Requirements 5.5**

### Property 12: Authentication Security

*For any* login attempt, the system should verify credentials against securely hashed passwords and implement rate limiting for failed attempts.

**Validates: Requirements 6.1, 6.5**

### Property 13: Session Management

*For any* successful authentication, the system should generate secure JWT tokens with appropriate expiration, and require re-authentication when sessions expire.

**Validates: Requirements 6.2, 6.3**

### Property 14: Input Validation

*For any* user or school data submission, the system should validate all required fields, email formats, password strength, and data format requirements.

**Validates: Requirements 1.5, 7.1, 7.2**

### Property 15: Referential Integrity

*For any* user management operation, the system should maintain referential integrity between users and schools, ensuring all foreign key relationships remain valid.

**Validates: Requirements 2.5, 7.3, 7.5**

### Property 16: User Interface Validation

*For any* form submission in the user management interface, the system should provide immediate validation feedback and display user-friendly error messages.

**Validates: Requirements 8.2, 8.5**

### Property 17: User List Display

*For any* user list query, the system should display all relevant information including role, school, and status for each user.

**Validates: Requirements 8.3**

### Property 18: Destructive Operation Confirmation

*For any* destructive operation like user deactivation, the system should display confirmation dialogs before proceeding.

**Validates: Requirements 8.4**

### Property 19: Audit Logging

*For any* user management operation, the system should create comprehensive audit log entries including user, timestamp, and action details.

**Validates: Requirements 9.1, 9.2**

### Property 20: Security Enforcement

*For any* administrative operation, the system should enforce HTTPS, implement CSRF protection for sensitive operations, and sanitize all user inputs.

**Validates: Requirements 9.3, 9.4, 9.5**

### Property 21: Pagination and Performance

*For any* large user list query, the system should implement pagination to handle datasets efficiently.

**Validates: Requirements 10.1**

### Property 22: Concurrency Safety

*For any* concurrent user management operations, the system should maintain data consistency through proper transaction handling.

**Validates: Requirements 10.4**

## Error Handling

### Error Scenario 1: Unauthorized Access

**Condition**: User attempts to access resources outside their permission scope
**Response**: Return 403 Forbidden with descriptive error message
**Recovery**: Redirect to appropriate dashboard page based on user role

### Error Scenario 2: Cross-School Access Violation

**Condition**: Non-super admin attempts to access different school's data
**Response**: Block operation and log security event
**Recovery**: Display error message and maintain current school context

### Error Scenario 3: Duplicate Email Registration

**Condition**: Attempt to create user with email that already exists for the school
**Response**: Return validation error with specific field information
**Recovery**: Highlight email field and suggest alternative or update existing user

### Error Scenario 4: School Deletion with Active Users

**Condition**: Super admin attempts to delete school that has active users
**Response**: Prevent deletion and show list of active users
**Recovery**: Require user deactivation or transfer before school deletion

### Error Scenario 5: Database Connection Failure

**Condition**: Database becomes unavailable during operation
**Response**: Return 503 Service Unavailable with retry information
**Recovery**: Implement exponential backoff retry mechanism

## Testing Strategy

### Unit Testing Approach

The system uses comprehensive unit testing with Jest and React Testing Library:

- **Component Testing**: Test all UI components in isolation with mock data
- **API Route Testing**: Test all endpoints with various input scenarios
- **Repository Testing**: Test database operations with test database
- **RBAC Testing**: Verify permission checks and role-based access
- **Validation Testing**: Test all input validation and error handling

**Coverage Goals**: Minimum 90% code coverage for all critical paths

### Property-Based Testing Approach

**Property Test Library**: fast-check for TypeScript

**Key Properties to Test**:
- Role permission consistency across all operations
- School context isolation for non-super admin users
- Email uniqueness constraints within schools
- Password hashing and verification correctness
- Database referential integrity maintenance

**Test Generation Strategy**:
- Generate random user data with various roles and school assignments
- Test permission boundaries with edge cases
- Verify security constraints under all conditions

### Integration Testing Approach

- **API Integration**: Test complete request/response cycles
- **Database Integration**: Test with real database connections
- **Authentication Integration**: Test with NextAuth.js session management
- **UI Integration**: Test user workflows end-to-end

## Performance Considerations

- **Database Indexing**: Indexes on email, school_id, and role columns for fast queries
- **Query Optimization**: Use prepared statements and connection pooling
- **Caching Strategy**: Cache user permissions and school data with Redis
- **Pagination**: Implement pagination for large user lists
- **Lazy Loading**: Load user details on demand rather than bulk loading

## Security Considerations

- **Password Security**: Use bcrypt with salt rounds ≥ 12 for password hashing
- **Session Management**: Secure JWT tokens with proper expiration
- **Input Validation**: Sanitize all user inputs to prevent injection attacks
- **Rate Limiting**: Implement rate limiting on authentication endpoints
- **Audit Logging**: Log all user management operations for security monitoring
- **HTTPS Enforcement**: Require HTTPS for all admin operations
- **CSRF Protection**: Implement CSRF tokens for state-changing operations

## Dependencies

- **NextAuth.js**: Authentication and session management
- **bcryptjs**: Password hashing and verification
- **Zod**: Runtime type validation and schema validation
- **MySQL2**: Database connectivity and query execution
- **React Hook Form**: Form handling and validation
- **Tailwind CSS**: UI styling and responsive design
- **React Query**: Server state management and caching
- **Jest**: Unit testing framework
- **React Testing Library**: Component testing utilities
- **fast-check**: Property-based testing library