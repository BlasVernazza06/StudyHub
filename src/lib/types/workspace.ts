import { Workspace, User, WorkspaceMember } from '@/generated/prisma'

export type WorkspaceWithRelations = Workspace & {
  owner: Pick<User, 'id' | 'name' | 'email' | 'image'>
  members: (WorkspaceMember & {
    user: Pick<User, 'id' | 'name' | 'email' | 'image'>
  })[]
  _count: {
    notes: number
    files: number
    messages: number
    invitations: number
  }
}