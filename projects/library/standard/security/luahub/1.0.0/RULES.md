---
version: "1.0.0"
language: en
---

# Security

## Contents

- [Terminology][terminology]
- [Application][application]
- [Principles][principles]
- [Requirements][requirements]
   - [Security by Design][security-by-design]
   - [Secure by Default][secure-by-default]
   - [Least Privilege][least-privilege]
   - [Fail Secure][fail-secure]
   - [Input Validation][input-validation]
   - [Output Safety][output-safety]
   - [Authentication][authentication]
   - [Access Control][access-control]
   - [Secrets Management][secrets-management]
   - [Data Minimization][data-minimization]
   - [Data Protection][data-protection]
   - [Cryptography][cryptography]
   - [Dependency Security][dependency-security]
   - [Error Handling][error-handling]
   - [Secure Logging][secure-logging]
   - [Resource Protection][resource-protection]
   - [Execution Safety][execution-safety]
   - [Communication Security][communication-security]
   - [Security Testing][security-testing]
   - [Vulnerability Management][vulnerability-management]
- [Secure Development Procedure][development]
- [Validation Criteria][validation]

## Terminology

| Term            | Definition                                                               |
| --------------- | ------------------------------------------------------------------------ |
| Asset           | Data, resources or functionality requiring protection.                   |
| Threat          | A potential cause of a security violation.                               |
| Vulnerability   | A weakness that can compromise system security.                          |
| Attack Surface  | The set of accessible points of interaction with a system.               |
| Trust Boundary  | A boundary between areas with different levels of trust.                 |
| Untrusted Data  | Data whose safety and validity have not been established.                |
| Sensitive Data  | Data whose disclosure or modification can cause harm.                    |
| Secret          | A confidential value that provides access or cryptographic capabilities. |
| Authentication  | Verification of the identity of a user or system.                        |
| Authorization   | Determination of permitted actions.                                      |
| Integrity       | Protection of data against unauthorized modification.                    |
| Confidentiality | Protection of data against unauthorized disclosure.                      |
| Availability    | Accessibility of a system and its resources for authorized use.          |

## Application

- This standard MUST apply to all projects containing
   software code.
- Requirements MUST be applied according to the
   relevant technological and functional context.
- Security MUST be considered throughout development
   and maintenance.
- Security mechanisms MUST correspond to actual threats
   and protected assets.
- Security requirements MUST take precedence over
   implementation simplicity and development convenience.
- Inapplicable requirements MUST NOT result in the
   implementation of unnecessary security mechanisms.
- Requirements MUST NOT be ignored solely because
   of their implementation complexity.

## Principles

| Principle                                            | Requirement                                                                         |
| ---------------------------------------------------- | ----------------------------------------------------------------------------------- |
| [Security by Design][security-by-design]             | Security MUST be considered during solution design.                                 |
| [Secure by Default][secure-by-default]               | Systems MUST use secure default configurations.                                     |
| [Least Privilege][least-privilege]                   | Systems MUST grant only necessary permissions.                                      |
| [Fail Secure][fail-secure]                           | Failures MUST NOT result in security bypasses.                                      |
| [Input Validation][input-validation]                 | Untrusted data MUST be validated before use.                                        |
| [Output Safety][output-safety]                       | Output data MUST be handled safely within its intended context.                     |
| [Authentication][authentication]                     | Identity MUST be verified before granting access that requires identification.      |
| [Access Control][access-control]                     | Access to protected resources MUST be controlled.                                   |
| [Secrets Management][secrets-management]             | Secrets MUST be protected against disclosure and unauthorized use.                  |
| [Data Minimization][data-minimization]               | Systems MUST process only necessary data.                                           |
| [Data Protection][data-protection]                   | Sensitive data MUST be protected throughout its lifecycle.                          |
| [Cryptography][cryptography]                         | Cryptographic operations MUST use established secure solutions.                     |
| [Dependency Security][dependency-security]           | Dependency security MUST be monitored and controlled.                               |
| [Error Handling][error-handling]                     | Errors MUST be handled securely.                                                    |
| [Secure Logging][secure-logging]                     | Logging MUST NOT introduce security threats.                                        |
| [Resource Protection][resource-protection]           | Resources MUST be protected against uncontrolled consumption.                       |
| [Execution Safety][execution-safety]                 | Code execution and system operations MUST be controlled.                            |
| [Communication Security][communication-security]     | Protected data MUST be transmitted securely.                                        |
| [Security Testing][security-testing]                 | Security mechanisms MUST be verified.                                               |
| [Vulnerability Management][vulnerability-management] | Identified vulnerabilities MUST be assessed and addressed according to their risks. |

## Requirements

### Security by Design

- Protected assets, trust boundaries and significant
   threats MUST be identified during solution design.
- Security MUST be considered before implementing
   functionality.
- The attack surface MUST be limited to necessary
   points of interaction.
- Protection of critical assets MUST account for
   the consequences of individual security mechanism
   failures.
- External systems MUST NOT be considered trusted
   without appropriate justification.
- Security MUST NOT rely exclusively on concealing
   implementation details.
- Simplification MUST NOT result in the removal
   of necessary security mechanisms.

### Secure by Default

- Default configurations MUST establish a secure
   system state.
- Access to protected resources MUST be denied
   until the necessary permissions are granted.
- Unused interfaces, functionality and permissions
   MUST be disabled.
- Insecure configurations MUST require explicit
   action by an authorized user.
- Production environments MUST NOT use debugging
   configurations that expose internal information.
- Systems MUST NOT use shared predefined passwords
   or secrets.

### Least Privilege

- Users, processes and services MUST receive only
   the permissions necessary for their responsibilities.
- Permissions MUST be restricted to necessary
   resources and operations.
- Elevated privileges MUST be used only when
   justified by established requirements.
- Temporary privileges MUST expire or be revoked
   when the corresponding operation is completed.
- Systems MUST NOT require administrative privileges
   when their functionality does not depend on them.

### Fail Secure

- Failure of an access verification mechanism MUST
   result in denial of the protected operation.
- Missing information required for an access decision
   MUST result in access denial.
- Errors MUST NOT transition the system into
   a less secure state.
- Fallback mechanisms MUST preserve the required
   security properties.
- Failure of a security mechanism MUST NOT result
   in its automatic deactivation.

### Input Validation

- Untrusted data MUST be validated at trust boundaries.
- Validation MUST account for data types, formats,
   sizes, ranges and permitted values.
- Data MUST be validated according to the semantics
   of the intended operation.
- Data MUST be converted into an unambiguous
   representation before validation when required
   for correct interpretation.
- Invalid data MUST be rejected or handled safely.
- Validation MUST be performed by the trusted
   component responsible for deciding whether the
   data can be used.
- Client-side validation MUST NOT replace validation
   by a trusted component.
- Data MUST NOT be considered safe solely on the
   basis of its source.

### Output Safety

- Output data MUST be handled according to the
   context in which it is used.
- Untrusted values MUST be separated from executable
   instructions.
- Database queries MUST use parameterized queries
   or equivalent secure mechanisms.
- HTML and other interpreted documents MUST use
   appropriate context-specific output encoding
   for untrusted values.
- User-provided markup MUST be sanitized or restricted
   when it contains potentially dangerous constructs.
- Untrusted data MUST NOT be interpreted as executable
   code without an appropriate secure execution
   mechanism according to [Execution Safety][execution-safety].

### Authentication

- Authentication mechanisms MUST use established
   and reviewed implementations.
- Authentication passwords MUST be stored using
   specialized password hashing algorithms with
   individual salts.
- Authentication attempts MUST be protected against
   automated brute-force attacks.
- Account recovery mechanisms MUST provide an
   appropriate level of security.
- Session identifiers and authentication tokens
   MUST be unpredictable and protected.
- Sessions and tokens MUST have a justified lifecycle
   and an appropriate revocation mechanism.
- Authentication passwords MUST NOT be stored
   in plaintext or using reversible encryption.
- System responses MUST NOT unnecessarily disclose
   the existence of user accounts.

### Access Control

- Access to protected resources MUST be verified
   before performing the corresponding operation.
- Access verification MUST account for the requesting
   identity, resource, action and applicable restrictions.
- Permission verification MUST be performed by
   a trusted system component.
- Access to individual data objects MUST account for
   object ownership and applicable user permissions.
- Revoked permissions MUST cease to be effective
   within the established access lifecycle.
- Authentication MUST NOT replace authorization.
- Hiding user interface elements MUST NOT be used
   as an independent access control mechanism.
- User-provided identifiers and parameters MUST NOT
   be treated as proof of authorization.

### Secrets Management

- Secrets MUST be stored using mechanisms appropriate
   to the nature of the protected data.
- Access to secrets MUST be restricted according to
   [Least Privilege][least-privilege].
- Secrets MUST support rotation and revocation where
   applicable to their purpose.
- Compromised secrets MUST be revoked or replaced.
- Secrets MUST NOT be embedded in source code,
   public configurations or exposed repositories.
- Secrets MUST NOT be transmitted through interfaces
   that are not intended for confidential data.
- Secrets intended for a trusted server MUST NOT
   be included in client-side builds.
- Secrets MUST NOT be exposed through logs, error
   messages or reports.

### Data Minimization

- Data collection, processing and storage MUST
   have a defined purpose.
- The amount of processed data MUST be limited to
   what is necessary to satisfy established requirements.
- Data retention periods MUST correspond to the
   purpose of the data and applicable requirements.
- Data that is no longer required MUST be deleted
   or anonymized according to the established
   retention policy.
- Systems MUST NOT collect sensitive data without
   justified necessity.
- Production data MUST NOT be used for development
   or testing without the necessary authorization
   and appropriate protection measures.

### Data Protection

- Sensitive data MUST be protected during storage,
   processing and transmission.
- Protection mechanisms MUST account for the
   confidentiality, integrity and availability
   of data.
- Access to sensitive data MUST be controlled
   according to [Access Control][access-control].
- Protection of backups, temporary files and
   exported data MUST correspond to the sensitivity
   of their contents.
- Systems MUST provide recovery mechanisms for
   critical data when required by established
   availability requirements.
- Encryption mechanisms MUST comply with
   [Cryptography][cryptography].
- Sensitive data MUST NOT be disclosed outside
   its authorized context.

### Cryptography

- Cryptographic algorithms and protocols MUST
   be recognized as secure for their intended purpose.
- Cryptographic operations MUST use established
   and reviewed implementations.
- Algorithms, key sizes and parameters MUST comply
   with applicable current security requirements.
- Cryptographic keys MUST be protected according to
   [Secrets Management][secrets-management].
- Cryptographic keys, tokens and other values
   requiring unpredictability MUST be generated using
   a cryptographically secure random number generator.
- Encryption MUST provide integrity and authenticity
   verification when required by the protected context.
- Nonces, salts and initialization vectors MUST
   be used according to the requirements of the
   corresponding algorithm.
- Values requiring uniqueness MUST NOT be reused
   in contexts where reuse compromises security.
- Custom cryptographic algorithms MUST NOT be used
   as security mechanisms.
- Obsolete algorithms recognized as insecure MUST NOT
   be used to protect data.
- Ordinary checksums and data encoding MUST NOT
   be used as substitutes for encryption.
- Cryptographic hashes MUST NOT be treated as
   independent proof of data authenticity.

### Dependency Security

- Dependencies MUST have a justified purpose.
- Dependencies MUST be obtained from trusted
   and verified sources.
- Dependency versions MUST be controlled.
- Reproducible dependency installation MUST be
   ensured using platform-supported mechanisms
   when required for secure builds.
- Direct and transitive dependencies MUST be checked
   for known vulnerabilities.
- Dependency updates MUST be assessed for compatibility
   and security impact.
- Compromised dependencies MUST be removed, replaced
   or isolated through effective protection measures.
- Dependency integrity MUST be verified using
   available reliable mechanisms.
- Dependencies MUST NOT be introduced without
   assessing their necessity and associated risks.

### Error Handling

- Errors MUST be handled within their corresponding
   execution context.
- Error handling MUST preserve the secure state
   according to [Fail Secure][fail-secure].
- Error messages MUST provide only the information
   necessary for their intended recipient.
- Diagnostic information MUST be provided only
   within an authorized context.
- Errors MUST NOT unnecessarily expose internal
   system details or protected configurations.
- Sensitive information MUST be protected according
   to [Data Protection][data-protection] and
   [Secrets Management][secrets-management].
- Errors affecting security MUST NOT be ignored
   or concealed without appropriate handling.

### Secure Logging

- Security-relevant events MUST be recorded when
   necessary for detecting and investigating
   security violations.
- Logged data MUST comply with
   [Data Minimization][data-minimization].
- Access to logs MUST be controlled according to
   [Access Control][access-control].
- Logs MUST be protected against unauthorized
   modification and deletion.
- Log volume and retention periods MUST be controlled.
- Untrusted data included in logs MUST be handled
   according to [Output Safety][output-safety].
- Logs MUST NOT contain secrets or unnecessarily
   retained sensitive data.
- Logging failures MUST NOT result in security
   mechanism bypasses.

### Resource Protection

- Operations accessible to untrusted entities
   MUST have justified resource consumption limits.
- Resource limits MUST account for memory,
   processing time, storage and network resources
   where applicable.
- File sizes and input data sizes MUST be limited
   according to the intended operation.
- Long-running operations MUST support time limits
   or cancellation when their execution can
   compromise system availability.
- Public interfaces MUST be protected against
   abusive request rates.
- Processing of archives and compressed data MUST
   account for the actual decompressed content size.
- Systems MUST NOT permit uncontrolled resource
   consumption through untrusted data.

### Execution Safety

- System command execution MUST be restricted
   to established requirements.
- Command arguments MUST be passed through secure
   mechanisms that separate data from instructions.
- Filesystem operations MUST be restricted to
   authorized resources.
- File paths MUST be validated against their actual
   resolved locations, including symbolic links.
- Memory operations MUST prevent out-of-bounds
   access, use-after-free and other memory safety
   violations.
- Concurrent operations MUST account for shared
   resource states and potential race conditions.
- Deserialization of untrusted data MUST use
   restricted and secure formats and mechanisms.
- Execution of untrusted code, when required by
   the intended functionality, MUST use appropriate
   isolation and resource restrictions.
- Untrusted data MUST NOT be passed directly
   to command or code interpreters as executable
   instructions.
- External network requests derived from untrusted
   data MUST be restricted to authorized destinations
   and protocols, including redirect handling.

### Communication Security

- Transmission of sensitive data over untrusted
   networks MUST use secure protocols.
- The identity of remote parties MUST be verified
   when required for secure communication.
- Certificate validation for secure connections
   MUST be performed correctly.
- Communication between services MUST account for
   trust boundaries and necessary permissions.
- Public network interfaces MUST expose only
   intended functionality.
- Browser-based applications MUST address cross-site
   request risks and enforce appropriate cross-origin
   access policies, including CSRF protection and
   CORS configuration where applicable.
- Software updates MUST be verified for integrity
   and authenticity before installation when the
   project distributes such updates.
- Secure connection verification MUST NOT be
   disabled to bypass configuration errors.
- Sensitive data MUST NOT be transmitted through
   insecure communication channels.

### Security Testing

- Security mechanisms MUST have verifiable
   correctness criteria.
- Changes affecting security MUST be accompanied
   by appropriate security checks.
- Tests MUST cover authorized and unauthorized
   operations within the applicable context.
- Tests MUST cover invalid input, boundary values
   and attempts to bypass security mechanisms.
- Tests MUST verify system behavior when security
   mechanisms fail.
- Vulnerability fixes MUST be accompanied by checks
   that prevent the recurrence of the vulnerability.
- Required security checks MUST be completed before
   the security of a release is approved.
- Test execution MUST comply with applicable
   project permissions and established workflows.
- Checks that have not been executed MUST be
   identified as unexecuted.
- Tests MUST NOT use real secrets or unprotected
   production data.
- Successful test execution MUST NOT be treated
   as proof that no vulnerabilities exist.

### Vulnerability Management

- Identified vulnerabilities MUST be assessed
   according to their likelihood of exploitation
   and potential consequences.
- Vulnerabilities MUST have a defined remediation
   priority.
- Vulnerabilities MUST be resolved or addressed
   through justified compensating security measures.
- Vulnerabilities in dependencies MUST be assessed
   alongside vulnerabilities in project code.
- Vulnerability fixes MUST be verified according
   to [Security Testing][security-testing].
- Releases MUST NOT be approved while unacceptable
   security risks remain unresolved.
- Known vulnerabilities MUST NOT be concealed
   or excluded from security assessment results.

## Secure Development Procedure

Prerequisite: the task, its requirements and the
applicable project context are defined.

1. Identify protected assets.
2. Identify trust boundaries and significant threats.
3. Determine applicable security requirements
   according to [Application][application].
4. Check for existing secure solutions.
5. Select security mechanisms appropriate to
   the identified threats.
6. Implement the solution according to the
   applicable [Requirements][requirements].
7. Review the changes and associated dependencies.
8. Prepare and perform applicable security checks
   according to [Security Testing][security-testing].
9. Assess identified vulnerabilities according to
   [Vulnerability Management][vulnerability-management].
10. Verify compliance with
    [Validation Criteria][validation].

Result: a solution that complies with applicable
security requirements, with identified risks,
verification results and outstanding checks documented.

## Validation Criteria

Each criterion MUST be evaluated within the applicable
technological and functional context according to
[Application][application].

| Criterion         | Condition                                                                                                                        |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| Design            | Protected assets, trust boundaries and significant threats are identified according to [Security by Design][security-by-design]. |
| Configuration     | Default configurations comply with [Secure by Default][secure-by-default].                                                       |
| Privileges        | Granted permissions comply with [Least Privilege][least-privilege].                                                              |
| Failure Safety    | System failures comply with [Fail Secure][fail-secure].                                                                          |
| Input             | Untrusted data is validated according to [Input Validation][input-validation].                                                   |
| Output            | Output handling complies with [Output Safety][output-safety].                                                                    |
| Authentication    | Identity verification complies with [Authentication][authentication].                                                            |
| Authorization     | Access to protected resources complies with [Access Control][access-control].                                                    |
| Secrets           | Secrets are protected according to [Secrets Management][secrets-management].                                                     |
| Data Minimization | Data processing and retention comply with [Data Minimization][data-minimization].                                                |
| Data Protection   | Sensitive data is protected according to [Data Protection][data-protection].                                                     |
| Cryptography      | Cryptographic operations comply with [Cryptography][cryptography].                                                               |
| Dependencies      | Dependency risks are assessed and controlled according to [Dependency Security][dependency-security].                            |
| Errors            | Error handling complies with [Error Handling][error-handling].                                                                   |
| Logging           | Logging complies with [Secure Logging][secure-logging].                                                                          |
| Resources         | Resource consumption complies with [Resource Protection][resource-protection].                                                   |
| Execution         | Code execution and system operations comply with [Execution Safety][execution-safety].                                           |
| Communication     | Communication mechanisms comply with [Communication Security][communication-security].                                           |
| Testing           | Required security checks and their execution status comply with [Security Testing][security-testing].                            |
| Vulnerabilities   | Identified vulnerabilities are assessed and addressed according to [Vulnerability Management][vulnerability-management].         |
| Compliance        | All applicable [Requirements][requirements] are satisfied.                                                                       |

- Failure to satisfy an applicable mandatory requirement
   MUST be treated as a security validation error.
- Unexecuted checks MUST NOT be reported as successful.
- Solution security MUST NOT be considered verified
   while required security checks remain incomplete.

<!-- LINKS -->

[terminology]: #terminology
[application]: #application
[principles]: #principles
[requirements]: #requirements
[security-by-design]: #security-by-design
[secure-by-default]: #secure-by-default
[least-privilege]: #least-privilege
[fail-secure]: #fail-secure
[input-validation]: #input-validation
[output-safety]: #output-safety
[authentication]: #authentication
[access-control]: #access-control
[secrets-management]: #secrets-management
[data-minimization]: #data-minimization
[data-protection]: #data-protection
[cryptography]: #cryptography
[dependency-security]: #dependency-security
[error-handling]: #error-handling
[secure-logging]: #secure-logging
[resource-protection]: #resource-protection
[execution-safety]: #execution-safety
[communication-security]: #communication-security
[security-testing]: #security-testing
[vulnerability-management]: #vulnerability-management
[development]: #secure-development-procedure
[validation]: #validation-criteria
