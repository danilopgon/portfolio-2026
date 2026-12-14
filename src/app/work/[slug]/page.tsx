import { caseMetadata, casePage, caseParams, type CaseProps } from '@/components/work/Case'

export const dynamicParams = false
export const generateStaticParams = caseParams
export const generateMetadata = ({ params }: CaseProps) => caseMetadata(params, 'es')
export default function Page({ params }: CaseProps) {
  return casePage(params, 'es')
}
