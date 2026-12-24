import { cookingApiHostBlock } from '@/lib/study/host-guard'
import {
  deleteRecipe,
  getRecipe,
  updateRecipe,
} from '@/lib/cooking/recipes-server'

export const dynamic = 'force-dynamic'

type Context = { params: Promise<{ slug: string }> }

export async function GET(request: Request, context: Context): Promise<Response> {
  const block = cookingApiHostBlock(request)
  if (block) return block
  return getRecipe((await context.params).slug)
}

export async function PUT(request: Request, context: Context): Promise<Response> {
  const block = cookingApiHostBlock(request)
  if (block) return block
  return updateRecipe(request, (await context.params).slug)
}

export async function DELETE(
  request: Request,
  context: Context,
): Promise<Response> {
  const block = cookingApiHostBlock(request)
  if (block) return block
  return deleteRecipe(request, (await context.params).slug)
}
