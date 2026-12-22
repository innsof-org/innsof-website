import { useLocale } from 'next-intl';
import type { Job } from '@/content/jobs';

export function JobFacts({ job }: { job: Job }) {
  const locale = useLocale();
  return (
    <ul className="job-facts">
      {[job.location, job.type, job.experience].map((fact) => (
        <li key={fact.en}>{fact[locale]}</li>
      ))}
    </ul>
  );
}
