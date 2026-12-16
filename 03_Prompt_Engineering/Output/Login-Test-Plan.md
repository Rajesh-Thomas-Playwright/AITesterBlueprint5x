# Functional Test Plan – VWO Login Module

| Field | Value |
|---|---|
| **Test Plan ID** | TP-VWO-LOGIN-001 |
| **Title** | Functional Test Plan – Login Module, http://app.vwo.com |
| **Version / Status** | 0.1 – Draft for review |
| **Author** | QA Engineer (TBD) |
| **Date** | 2026-11-20 |

> **Conventions:** Items marked **(Recommendation)** are proposed by QA and are not part of the approved requirements. Items marked **Requires clarification** are unspecified in the requirements and must not be assumed.

---

## Approved Requirements (Baseline)

| ID | Requirement |
|---|---|
| REQ-01 | Registered users can log in with valid credentials. |
| REQ-02 | Invalid credentials must not grant access. |
| REQ-03 | Email and password are mandatory. |
| REQ-04 | Successful login opens the authenticated dashboard. |
| REQ-05 | Invalid login shows the error message: "Your email, password, IP address or locaion did not match" (spelling "locaion" as supplied – see Open Questions OQ-01). |

---

## 1. Test Plan

### 1.1 Objective

- Verify the login module behaves according to REQ-01 to REQ-05.
- Confirm that only registered users with valid credentials reach the authenticated dashboard.
- Confirm that invalid or incomplete input is rejected and does not grant access.
- Surface unspecified behaviour as open questions rather than assuming it.

### 1.2 Scope

#### In Scope (Inclusions)

| # | Area | Related Req. |
|---|---|---|
| 1 | Login with valid email and password | REQ-01 |
| 2 | Login with invalid credentials (wrong email, wrong password, both wrong, unregistered user) | REQ-02, REQ-05 |
| 3 | Mandatory-field validation (empty email, empty password, both empty) | REQ-03 |
| 4 | Redirect to and display of the authenticated dashboard after successful login | REQ-04 |
| 5 | Error message shown on invalid login | REQ-05 |
| 6 | Verification that unauthenticated users cannot reach the dashboard directly | REQ-02, REQ-04 |

#### Out of Scope

| # | Item | Reason |
|---|---|---|
| 1 | Dashboard features and content beyond confirming authenticated access | Separate module |
| 2 | Registration, forgot/reset password, SSO, 2FA/MFA | Not in supplied requirements |
| 3 | Password complexity rules | Not specified – Requires clarification |
| 4 | Session timeout / expiry and logout | Not specified – Requires clarification |
| 5 | Account lockout / rate limiting / CAPTCHA | Not specified – Requires clarification |
| 6 | Performance, load, security penetration, accessibility, localization | Functional plan only (Recommendation: cover in separate plans) |
| 7 | IP address / location-based blocking logic | Mentioned in error text only; rules not defined – Requires clarification |

### 1.3 Test Environments

| Item | Detail |
|---|---|
| Application URL | http://app.vwo.com |
| Environment type | Requires clarification (production vs. staging/test) |
| Browsers | Requires clarification. **(Recommendation)** Latest Chrome, Firefox, Edge; Safari if supported |
| Devices / OS | Requires clarification. **(Recommendation)** Windows 11 desktop as baseline |
| Network | Standard internet access; same network location for all runs (IP/location may affect login per REQ-05) |
| Access | Valid registered test accounts supplied by the product team |

### 1.4 Test Data

| ID | Data Set | Description | Expected Use |
|---|---|---|---|
| TD-01 | Valid registered user | Existing email + correct password | Positive login |
| TD-02 | Valid email, wrong password | Registered email, incorrect password | Negative |
| TD-03 | Wrong email, valid password | Unregistered email, any password | Negative |
| TD-04 | Wrong email, wrong password | Both incorrect | Negative |
| TD-05 | Empty email | Email blank, password populated | Mandatory-field check |
| TD-06 | Empty password | Email populated, password blank | Mandatory-field check |
| TD-07 | Both empty | Both blank | Mandatory-field check |
| TD-08 | Whitespace-only values | Spaces in email and/or password | Boundary |
| TD-09 | Malformed email | e.g. missing "@" or domain | Boundary – expected behaviour Requires clarification |
| TD-10 | Case variation | Email with different letter case; password with different case | Boundary – expected behaviour Requires clarification |
| TD-11 | Leading/trailing spaces | Around otherwise valid email/password | Boundary – expected behaviour Requires clarification |

> Do not use real customer credentials. Store test credentials securely and never commit them to the repository.

### 1.5 Defect Reporting Procedure

1. Log each defect in the agreed tracker (Requires clarification: tool) with: ID, title, requirement ID, test case ID, steps, expected vs. actual, environment/browser, screenshot/video, severity, priority.
2. **(Recommendation)** Severity scale: Critical (access granted with invalid credentials), High (valid user cannot log in), Medium (wrong/missing error message), Low (cosmetic).
3. Triage defects daily during execution; retest on fix; regression-test related login cases.
4. Where the behaviour is unspecified, raise it as a **clarification query** first, not a defect.

---

## 2. Test Strategy

| Aspect | Approach |
|---|---|
| Test type | Functional, black-box testing driven by REQ-01 to REQ-05 |
| Design techniques | Equivalence partitioning (valid / invalid / empty), boundary value analysis (whitespace, case, malformed input, only where supported by requirements), decision table for email × password combinations |
| Execution | Manual first; **(Recommendation)** automate stable cases afterward (e.g. Playwright/Selenium) for regression |
| Traceability | Every test case maps to a requirement ID |
| Unspecified behaviour | Marked "Requires clarification"; tested only for observation and reported, not pass/failed against assumed rules |
| Regression | Re-run all High-priority cases on every build touching login |

### 2.1 Test Scenarios

**Priority:** H = High, M = Medium, L = Low. **Type:** P = Positive, N = Negative, B = Boundary.

| ID | Scenario | Type | Test Data | Steps (summary) | Expected Result | Req. | Pri. |
|---|---|---|---|---|---|---|---|
| TC-LOGIN-001 | Login with valid credentials | P | TD-01 | Open login page; enter valid email and password; submit | User is authenticated and the dashboard opens | REQ-01, REQ-04 | H |
| TC-LOGIN-002 | Dashboard accessible after login | P | TD-01 | Log in successfully; observe landing page | Authenticated dashboard is displayed | REQ-04 | H |
| TC-LOGIN-003 | Valid email, wrong password | N | TD-02 | Enter registered email with wrong password; submit | Access denied; error message per REQ-05; stays off dashboard | REQ-02, REQ-05 | H |
| TC-LOGIN-004 | Unregistered email, any password | N | TD-03 | Enter unregistered email and password; submit | Access denied; error message per REQ-05 | REQ-02, REQ-05 | H |
| TC-LOGIN-005 | Both email and password wrong | N | TD-04 | Enter incorrect email and password; submit | Access denied; error message per REQ-05 | REQ-02, REQ-05 | M |
| TC-LOGIN-006 | Error message text verification | N | TD-02 | Trigger invalid login; compare text | Message matches exactly: "Your email, password, IP address or locaion did not match" (confirm spelling – OQ-01) | REQ-05 | H |
| TC-LOGIN-007 | Empty email | N | TD-05 | Leave email blank; enter password; submit | Login not allowed (mandatory field); exact validation message Requires clarification | REQ-03 | H |
| TC-LOGIN-008 | Empty password | N | TD-06 | Enter email; leave password blank; submit | Login not allowed (mandatory field); exact validation message Requires clarification | REQ-03 | H |
| TC-LOGIN-009 | Both fields empty | N | TD-07 | Submit with both blank | Login not allowed; exact validation message Requires clarification | REQ-03 | H |
| TC-LOGIN-010 | Direct dashboard URL without login | N | None | In a fresh session, open the dashboard URL directly | Dashboard not shown to unauthenticated user; resulting redirect/behaviour Requires clarification | REQ-02, REQ-04 | H |
| TC-LOGIN-011 | Whitespace-only email/password | B | TD-08 | Enter spaces in fields; submit | Access not granted; whether treated as empty or invalid Requires clarification | REQ-02, REQ-03 | M |
| TC-LOGIN-012 | Malformed email format | B | TD-09 | Enter malformed email with any password; submit | Access not granted; validation vs. error message Requires clarification | REQ-02 | M |
| TC-LOGIN-013 | Email letter-case variation | B | TD-10 | Log in with valid account using different email case | Behaviour Requires clarification (observe and record) | REQ-01 | L |
| TC-LOGIN-014 | Password case sensitivity | B | TD-10 | Log in with valid email and password in altered case | Access not granted if password differs (confirm case-sensitivity rule) – Requires clarification | REQ-02 | M |
| TC-LOGIN-015 | Leading/trailing spaces around valid credentials | B | TD-11 | Add spaces around valid email/password; submit | Behaviour Requires clarification (observe and record) | REQ-01 | L |
| TC-LOGIN-016 | Error shown without granting access (no partial session) | N | TD-02 | After failed login, try to open dashboard URL | Dashboard not accessible | REQ-02 | H |
| TC-LOGIN-017 | Retry after failed login | P | TD-02 then TD-01 | Fail once, then log in with valid credentials | Login succeeds and dashboard opens (assuming no lockout – Requires clarification) | REQ-01, REQ-04 | M |

---

## 3. Test Schedule

Dates are placeholders and are **Recommendations**; confirm with the project team.

| Phase | Activity | Duration (est.) | Owner |
|---|---|---|---|
| 1 | Requirement review and clarification | 1 day | QA + BA |
| 2 | Test case design and review | 1–2 days | QA |
| 3 | Test environment and data setup | 0.5 day | QA + DevOps |
| 4 | Test execution (cycle 1) | 1–2 days | QA |
| 5 | Defect retest and regression | 1 day | QA |
| 6 | Reporting and closure | 0.5 day | QA |

---

## 4. Test Deliverables

| # | Deliverable | Description |
|---|---|---|
| 1 | Test Plan | This document |
| 2 | Test cases | Detailed steps for TC-LOGIN-001 to 017 |
| 3 | Requirements Traceability Matrix | REQ-01 to REQ-05 mapped to test cases |
| 4 | Test data sheet | TD-01 to TD-11 (credentials stored securely) |
| 5 | Test execution report | Pass/fail/blocked per case, per cycle |
| 6 | Defect reports | Logged in the agreed tracker |
| 7 | Clarification log | Open Questions and their resolutions |
| 8 | Test summary / closure report | Coverage, defect summary, residual risks |

---

## 5. Entry and Exit Criteria

> All criteria below are **Recommendations**.

### 5.1 Entry Criteria

- Requirements REQ-01 to REQ-05 are approved and baselined.
- Login page at http://app.vwo.com is deployed and reachable.
- Valid test accounts are available and confirmed working.
- Test plan and test cases are reviewed.
- Open questions affecting High-priority cases are answered or explicitly accepted as risks.

### 5.2 Exit Criteria

- 100% of High-priority test cases executed; at least 95% of all planned cases executed.
- All High-priority cases pass, or failures are accepted by stakeholders.
- No open Critical or High severity defects.
- All open Medium/Low defects documented with agreed disposition.
- Traceability matrix shows every requirement covered.
- Open questions resolved or documented as known gaps.

---

## 6. Test Execution

### 6.1 Entry Criteria (Recommendation)

- Stable build deployed to the agreed environment.
- Test data verified.
- Defect tracker and evidence capture method ready.

### 6.2 Exit Criteria (Recommendation)

- Planned cycle completed and results recorded.
- Failed cases have linked defects.
- Blocked cases have documented reasons.

---

## 7. Test Closure

### 7.1 Entry Criteria (Recommendation)

- Test execution exit criteria met.
- Retesting and regression of fixed defects complete.

### 7.2 Exit Criteria (Recommendation)

- Test summary report reviewed and signed off.
- Test artefacts archived.
- Residual risks and unresolved questions handed over to stakeholders.

---

## 8. Tools

| Purpose | Tool |
|---|---|
| Test case management | Requires clarification (e.g. spreadsheet, TestRail, Jira/Xray) |
| Defect tracking | Requires clarification |
| Browser dev tools / screen capture | Built-in browser tools for evidence |
| Automation (optional) | **(Recommendation)** Playwright or Selenium for regression |
| Documentation | Markdown in repository |

---

## 9. Risks and Mitigations

| # | Risk | Impact | Likelihood | Mitigation |
|---|---|---|---|---|
| R1 | Unspecified behaviours (password rules, lockout, session timeout, validation messages) lead to wrong assumptions | Medium | High | Log as open questions; test for observation only until clarified |
| R2 | Error message contains apparent typo ("locaion"); tests may fail against corrected text | Medium | Medium | Confirm exact expected text with product owner (OQ-01) |
| R3 | Test accounts unavailable or locked after repeated failed attempts | High | Medium | Obtain spare accounts; clarify lockout policy (OQ-05) |
| R4 | IP/location in the error message suggests location-based rules that can alter results by test location | Medium | Medium | Run tests from a consistent network; clarify rules (OQ-03) |
| R5 | Testing on a production environment risks affecting real accounts | High | Low–Medium | Confirm environment; use dedicated test accounts only |
| R6 | Site uses HTTP (per supplied URL) – credentials may be transmitted insecurely | High | Low | Confirm whether HTTPS redirect applies; raise security review separately (out of scope here) |
| R7 | Environment/third-party instability blocks execution | Medium | Low | Schedule buffer; retry and document blocked cases |

---

## 10. Open Questions (Requires Clarification)

| ID | Question | Affects |
|---|---|---|
| OQ-01 | Is the error text "Your email, password, IP address or locaion did not match" exact, including the spelling "locaion"? | TC-LOGIN-003 to 006 |
| OQ-02 | What are the password rules (length, complexity, case sensitivity)? | TC-LOGIN-011, 014 |
| OQ-03 | How do IP address / location affect login, and what is expected when they don't match? | R4, scope |
| OQ-04 | What validation message/behaviour is shown for empty fields and malformed email (inline, tooltip, error banner)? | TC-LOGIN-007 to 009, 012 |
| OQ-05 | Is there an account lockout, rate limit, or CAPTCHA after repeated failures? | TC-LOGIN-017, R3 |
| OQ-06 | What are the session timeout and logout behaviours? | Out of scope |
| OQ-07 | Is email matching case-insensitive, and are leading/trailing spaces trimmed? | TC-LOGIN-013, 015 |
| OQ-08 | What is the dashboard URL, and where is an unauthenticated user redirected? | TC-LOGIN-002, 010 |
| OQ-09 | Which environment (production/staging), browsers, and devices are in scope? | Section 1.3 |
| OQ-10 | Which tools are used for test management and defect tracking? | Section 8 |

---

## 11. Approvals

| Role | Name | Signature | Date |
|---|---|---|---|
| QA Engineer (Author) | | | |
| QA Lead / Manager | | | |
| Product Owner / BA | | | |
| Development Lead | | | |
