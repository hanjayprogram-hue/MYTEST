# Production checklist

- [ ] Configure Supabase project and environment variables.
- [ ] Run the initial SQL migration and review RLS policies.
- [ ] Implement admin authentication and protected admin routes.
- [ ] Add event-specific registration fields and validation.
- [ ] Add privacy notice and parent/guardian consent workflow.
- [ ] Add rate limiting and CAPTCHA/abuse protection.
- [ ] Implement an idempotent Google Sheets outbox worker with retry/backoff.
- [ ] Add audit triggers, exports, backups and monitoring.
- [ ] Test end-to-end before accepting live student information.