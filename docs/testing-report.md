# LostLink – Testing Report

## 1. Introduction

This document records the manual testing performed on the LostLink Campus Lost & Found Management System.

## 2. Functional Testing

| Test Case | Expected Result | Observed Result |
|---|---|---|
| User Registration | Account created | Passed |
| User Login | User authenticated | Passed |
| Dashboard | Dashboard displayed | Passed |
| Report Lost Item | Item report created | Passed |
| Report Found Item | Item report created | Passed |
| Browse Items | Items displayed | Passed |
| Submit Claim | Claim submitted | Passed |
| Approve Claim | Claim approved | Passed |
| Reject Claim | Claim rejected | Passed |
| Possible Matches | Matching reports displayed | Passed |
| Contact Details | Visible after approval | Passed |
| Mark Returned | Item status updated | Passed |

## 3. Security Testing

| Test Case | Expected Result | Observed Result |
|---|---|---|
| Access dashboard after logout | Redirect to login | Passed |
| Access another user's edit controls | Restricted | Passed in UI test |
| Required fields left empty | Form submission blocked | Passed |
| Protected API without authentication | Login required | Passed |

Note: Backend authorization bypass testing is still pending.

## 4. API Testing

### Health Endpoint

`GET /api/health`

Result:

```json
{
  "status": "ok",
  "database": "connected"
}
```

Status: Passed.

### Metadata Endpoint

`GET /api/meta`

Result: Categories and campus locations returned successfully.

Status: Passed.

### Statistics Endpoint

`GET /api/stats`

Result without authentication:

```json
{
  "message": "Please log in"
}
```

Status: Expected authentication protection.

## 5. Production Build Testing

Command:

```bash
npm run build
```

Result:
- Vite build successful.
- 118 modules transformed.
- CSS and JavaScript bundles generated.
- No build errors.
- Build completed in 1.82 seconds.

Status: Passed.

## 6. Conclusion

The main LostLink application workflows have been manually tested successfully.

Further backend authorization, security, and edge-case testing should be completed before final deployment.

<img width="995" height="565" alt="image" src="https://github.com/user-attachments/assets/d6f4b6e9-71da-4c15-9a43-d170b61ff885" />
<img width="1080" height="609" alt="image" src="https://github.com/user-attachments/assets/208267b5-6500-43ce-aed0-289aa4316f74" />
<img width="971" height="614" alt="image" src="https://github.com/user-attachments/assets/3265c861-2781-4932-bdf6-93c864fd002a" />
<img width="1178" height="558" alt="image" src="https://github.com/user-attachments/assets/3bb2224e-78b2-4e65-bb2b-0b833c4cfea4" />



