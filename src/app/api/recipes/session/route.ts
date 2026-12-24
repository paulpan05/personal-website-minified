import { cookingApiHostBlock } from '@/lib/study/host-guard'
import { recipeSession } from '@/lib/cooking/recipes-server'

export const dynamic = 'force-dynamic'

export function GET(request: Request): Promise<Response> {
  const block = cookingApiHostBlock(request)
  if (block) return Promise.resolve(block)
  return recipeSession(request)
}
