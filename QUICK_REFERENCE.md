# Quick Reference - Management Pages

## Access Management Pages

1. Login as **admin** user
2. Navigate to Dashboard
3. Click sidebar menu items:
   - 🏥 **Patients** - Manage patient records
   - 👨‍⚕️ **Surgeons** - Manage surgeon staff
   - 💉 **Anesthesists** - Manage anesthesia team
   - 🛡️ **Insurance** - Manage insurance providers

---

## Patient Form Fields Quick Reference

### Required Fields ⚠️
- **Name** - Patient full name
- **MRN** - Medical Record Number (unique)

### Basic Info
- Age (number)
- Gender (select: unknown/male/female/other)
- Address (text)
- ASA Class (text: I, II, III, IV, V)

### Surgery Details
- Date of Operation (date picker)
- Time From (time picker)
- Time To (time picker)
- Type of Anaesthesia (text)
- Surgical Speciality (text)
- Surgery Type (text)
- Surgery Category (text)

### Medical Info
- Diagnosis (textarea)
- Procedures (comma-separated)
- Remarks (textarea)

### References (Dropdowns)
- Surgeon (select from existing surgeons)
- Anesthesist (select from existing anesthesists)
- Insurance (select from existing insurances)

---

## Surgeon/Anesthesist Form Fields

### Required Fields ⚠️
- **Name** - Full name
- **Employee ID** - Unique identifier

### Optional Fields
- Specialty (e.g., "Cardiothoracic Surgery")
- Phone (tel input)
- Email (email input)

---

## Insurance Form Fields

### Required Fields ⚠️
- **Insurance Name** - Provider name
- **Policy Number** - Unique policy identifier

### Optional Fields
- Coverage Details (text)
- Contact (phone or email)

---

## Keyboard Shortcuts & Tips

- **Tab** - Move between form fields
- **Enter** - Submit form (when in form)
- **Esc** - Close user menu dropdown
- **Click outside** - Close dropdowns

---

## Common Workflows

### Add New Patient (Complete Flow)
1. Patients → "+ Add Patient"
2. Fill: Name, MRN (required)
3. Fill: Age, Gender, Address
4. Fill: Operation date, times
5. Fill: Diagnosis, procedures
6. Select: Surgeon, Anesthesist, Insurance
7. Add remarks if needed
8. Click "Create Patient"

### Quick Add Surgeon
1. Surgeons → "+ Add Surgeon"
2. Fill: Name, Employee ID
3. Fill: Specialty, Phone, Email
4. Click "Create"

### Edit Any Record
1. Find record in table
2. Click ✏️ (blue edit button)
3. Modify fields
4. Click "Update"

### Delete Any Record
1. Find record in table
2. Click 🗑️ (red delete button)
3. Confirm deletion
4. Record removed

---

## Visual Reference

### Button Colors
- 🔵 **Blue** - Primary actions (Add, Create, Update)
- ⚪ **Gray** - Secondary actions (Cancel)
- 🔵 **Light Blue** - Edit button
- 🔴 **Light Red** - Delete button

### Status Indicators
- 🔄 **Loading...** - Operation in progress
- ✅ **Success** - Record created/updated
- ❌ **Error** - Operation failed (see message)
- 📭 **Empty** - No records found

---

## Data Table Columns

### Patients Table
| Column | Description |
|--------|-------------|
| MRN | Medical Record Number (blue, clickable) |
| Name | Patient full name |
| Age | Patient age or "N/A" |
| Gender | Badge with gender |
| Diagnosis | Truncated diagnosis text |
| Operation Date | Formatted date or "N/A" |
| Surgery Type | Type of surgery or "N/A" |
| Actions | Edit/Delete buttons |

### Surgeons/Anesthesists Table
| Column | Description |
|--------|-------------|
| Employee ID | Unique ID (blue) |
| Name | Staff member name |
| Specialty | Their specialty or "N/A" |
| Phone | Contact phone or "N/A" |
| Email | Contact email or "N/A" |
| Actions | Edit/Delete buttons |

### Insurance Table
| Column | Description |
|--------|-------------|
| Policy Number | Unique policy ID (blue) |
| Insurance Name | Provider name |
| Coverage Details | Coverage info or "N/A" |
| Contact | Contact info or "N/A" |
| Actions | Edit/Delete buttons |

---

## API Endpoints Used

```
POST   /api/patients           - Create patient
GET    /api/patients           - Get all patients
GET    /api/patients/:id       - Get patient by ID
PUT    /api/patients/:id       - Update patient (full)
PATCH  /api/patients/:id       - Update patient (partial)
DELETE /api/patients/:id       - Delete patient

POST   /api/surgeons           - Create surgeon
GET    /api/surgeons           - Get all surgeons
PUT    /api/surgeons/:id       - Update surgeon
DELETE /api/surgeons/:id       - Delete surgeon

POST   /api/anesthesists       - Create anesthesist
GET    /api/anesthesists       - Get all anesthesists
PUT    /api/anesthesists/:id   - Update anesthesist
DELETE /api/anesthesists/:id   - Delete anesthesist

POST   /api/insurances         - Create insurance
GET    /api/insurances         - Get all insurances
PUT    /api/insurances/:id     - Update insurance
DELETE /api/insurances/:id     - Delete insurance
```

---

## Error Messages & Solutions

| Error Message | Cause | Solution |
|--------------|-------|----------|
| "Failed to fetch [entities]" | Backend not running | Start backend server |
| "Operation failed" | Network/server error | Check console, retry |
| "Invalid credentials" | Wrong login | Use correct username/password |
| No dropdowns populated | Missing related data | Create surgeons/anesthesists first |
| Validation error | Required field empty | Fill all required (*) fields |

---

## Best Practices

### Before Adding Patients:
1. ✅ Create surgeons first
2. ✅ Create anesthesists first
3. ✅ Create insurance providers first
4. ✅ Then add patients with references

### Form Completion:
- Fill required fields first (marked with *)
- Use realistic data for testing
- Procedures: Enter as "Procedure 1, Procedure 2"
- Times: Use 24-hour format (08:30, 14:45)
- Dates: Select from picker for correct format

### Data Management:
- Edit instead of delete+create when possible
- Use remarks field for important notes
- Keep Employee IDs consistent (e.g., DOC001, DOC002)
- Keep Policy Numbers formatted (e.g., POL-2024-001)

---

## Responsive Behavior

### Desktop (> 768px)
- Multi-column forms
- Full table width
- All columns visible

### Tablet (768px - 480px)
- Single-column forms
- Horizontal scroll on tables
- Compact spacing

### Mobile (< 480px)
- Stacked form fields
- Vertical action buttons
- Essential columns only

---

## Component Files

```
src/
├── components/
│   ├── Dashboard.js              ← Main dashboard with navigation
│   ├── Dashboard.css             ← Dashboard styling
│   ├── PatientManagement.js      ← Patient CRUD
│   ├── SurgeonManagement.js      ← Surgeon CRUD
│   ├── AnesthesistManagement.js  ← Anesthesist CRUD
│   ├── InsuranceManagement.js    ← Insurance CRUD
│   └── ManagementPage.css        ← Shared management styling
└── services/
    ├── patientService.js         ← Patient API calls
    ├── surgeonService.js         ← Surgeon API calls
    ├── anesthesistService.js     ← Anesthesist API calls
    ├── insuranceService.js       ← Insurance API calls
    └── index.js                  ← Service exports
```

---

## Testing Checklist

- [ ] Login as admin
- [ ] Create a surgeon
- [ ] Create an anesthesist
- [ ] Create an insurance provider
- [ ] Create a patient with all fields
- [ ] Edit patient record
- [ ] Delete patient record
- [ ] Test form validation (empty required fields)
- [ ] Test dropdown selections
- [ ] Test on mobile device/responsive view
- [ ] Logout and login again
- [ ] Verify data persists

---

## Support

For detailed information:
- Full documentation: `HOSPITAL_MANAGEMENT_GUIDE.md`
- API integration: `API_INTEGRATION_GUIDE.md`
- Authentication: `ROLE_BASED_AUTH_GUIDE.md`
- Backend setup: `BACKEND_INTEGRATION.md`

---

**Quick Start**: Login → Patients → + Add Patient → Fill Form → Create Patient ✅
