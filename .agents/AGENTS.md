# USCIS-Journey Workspace Customization Rules

These rules govern the engineering standards and behavioral constraints for the **USCIS-Journey** repository.

## 📐 Core Engineering Principles

1. **Scalability First**: Never sacrifice scalability for short-term speed.
2. **DRY (Don't Repeat Yourself)**: Prefer reusable components and shared utility packages over duplicated code.
3. **Documentation**: Every feature must include clear inline documentation and architectural updates in `/docs` where appropriate.
4. **Testing**: Every feature must include unit tests where appropriate.
5. **Clean Architecture & SOLID**: Keep code decoupled, highly cohesive, and adhere to SOLID principles.
6. **Consistent UI Design System**: Maintain a consistent design system matching the approved Stitch designs (using `@uscis-journey/ui`).
7. **No Unannounced Breaking Changes**: Never introduce breaking changes without documenting them in the system walkthrough or architecture plan.
8. **Security & Privacy by Design**: Immigration data is highly sensitive. Application-level envelope encryption for PII and strict TLS/CORS layers are mandatory.
9. **Separation of Concerns**: Keep business logic (services/core API) separate from presentation logic (Next.js client views).
10. **Standardized Feature Delivery Walkthrough**: Every completed feature must include:
    * Summary
    * Files created or modified
    * Dependencies
    * Manual testing steps
    * Future improvement suggestions
