import { useTranslations } from 'next-intl';
import { Message } from '@/components/sections/message';

export default function NotFound() {
  const t = useTranslations('notFound');
  return <Message title={t('title')} text={t('text')} />;
}
