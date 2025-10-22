import { z } from 'zod'

export const createWorkspaceSchema = z.object({
  name: z.string().min(1, "El nombre es requerido").max(50),
  description: z.string().max(500).optional(),
  color: z.string().regex(/^#[0-9A-F]{6}$/i, "Color inválido").optional(),
  icon: z.string().emoji("Debe ser un emoji").optional(),
})

export const updateWorkspaceSchema = z.object({
  name: z.string().min(1).max(50).optional(),
  description: z.string().max(500).optional(),
  color: z.string().regex(/^#[0-9A-F]{6}$/i).optional(),
  icon: z.string().optional(),
})

export const addUserToWorkspaceSchema = z.object({
  email: z
    .string()
    .min(1, "El correo electronico es requerido")
    .email("Correo electronico invalido")
})

// Inferir el tipo desde el schema
export type CreateWorkspaceInput = z.infer<typeof createWorkspaceSchema>
export type UpdateWorkspaceInput = z.infer<typeof updateWorkspaceSchema>
export type AddUserToWorkspaceInput = z.infer<typeof addUserToWorkspaceSchema>