import { cookingApiHostBlock } from '@/lib/study/host-guard'
import { createRecipe, listRecipes } from '@/lib/cooking/recipes-server'

export const dynamic = 'force-dynamic'

export function GET(request: Request): Promise<Response> {
  const block = cookingApiHostBlock(request)
  if (block) return Promise.resolve(block)
  return listRecipes()
}

export function POST(request: Request): Promise<Response> {
  const block = cookingApiHostBlock(request)
  if (block) return Promise.resolve(block)
  return createRecipe(request)
}
