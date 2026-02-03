---
id: PRD-001
status: DRAFT
owner_agent: PM Agent
created_at: 2026-02-03
tags: [prd, core, requirements]
---

# PRD: Workspace Task Manager SaaS

## 1. Goal
Build a SaaS where an Admin creates a Workspace, invites Members, creates Projects and Tasks, and approves tasks for completion.

**Success Criteria:**
- Fully functional RLS (Security)
- Invite flow working
- Admin approval workflow functional
- Deployed to Netlify (Staging & Prod)

## 2. User Roles
### Admin
- Creates workspace
- Invites members (email + token)
- CRUD Projects
- CRUD Tasks
- Approves tasks (Gatekeeper)

### Member
- Views projects in workspace
- Creates tasks (optional in future, scoped in for now)
- Updates task status to "in_review"
- Cannot approve tasks

## 3. Data Model (High Level)
- **workspaces**: `id`, `name`, `owner_id`
- **workspace_members**: `workspace_id`, `user_id`, `role` (admin/member)
- **projects**: `id`, `workspace_id`, `name`
- **tasks**: 
    - `id`, `project_id`, `workspace_id`
    - `title`, `description`, `status` (draft, in_review, approved, done)
    - `assignee_id`, `approved_by`

## 4. Critical Security (RLS)
- **Isolation**: Tenant isolation by `workspace_id`.
- **Role checks**: 
    - `workspace_members` table is the source of truth for permissions.
    - Only Admins can INSERT/UPDATE/DELETE Projects.
    - Members can only UPDATE tasks they are assigned or created (logic to be finalized in Arch).

## 5. Critical User Journeys
1. **Onboarding**: Signup -> Create Workspace -> Create Project.
2. **Member Flow**: Join via Token -> View Project -> Create Task -> Send to Review.
3. **Admin Flow**: View "in_review" tasks -> Approve.

## 6. Pilot Features
1. Auth + Workspace
2. Member Invites
3. Project CRUD
4. Task Workflow (Draft -> In Review -> Approved)
