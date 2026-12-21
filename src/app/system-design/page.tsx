import { redirect } from 'next/navigation'

export const dynamic = 'force-dynamic'

/** Legacy URL: the study tab became the /study hub. */
export default function LegacySystemDesignPage() {
  redirect('/study/system-design')
}
