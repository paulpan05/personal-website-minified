import type { Metadata } from 'next'
import StudyGate from '@/components/Study/StudyGate'
import { AccountPanel } from '@/components/Study/AuthForms'
import { authAppName, authSurface } from '@/lib/study/auth-surface'
import { assertAuthHost } from '@/lib/study/host-guard'

export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: `Account · ${authAppName(await authSurface())}`,
    robots: { index: false, follow: false },
  }
}

export default async function Page() {
  await assertAuthHost()
  const surface = await authSurface()
  const cooking = surface === 'cooking'
  return (
    <StudyGate
      title="Account"
      intro={
        <p>
          {cooking
            ? 'Your account is shared with the Study hub; on Cooking it only enables recipe editing for the owner.'
            : 'Your account only saves and syncs progress.'}
        </p>
      }
      backHref="/"
      backLabel={cooking ? 'Cooking' : surface === 'etch' ? 'Etch' : 'Study'}
      mergePrompt={!cooking}
    >
      <AccountPanel surface={surface} />
    </StudyGate>
  )
}
