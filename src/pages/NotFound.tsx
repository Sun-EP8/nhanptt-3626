import { useTranslation } from 'react-i18next';
import { Button } from '@heroui/react';
import { AlertCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function NotFound() {
  const { t } = useTranslation();

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      <div className="text-center px-4">
        <div className="flex justify-center mb-6">
          <AlertCircle className="w-24 h-24 text-red-500" />
        </div>
        
        <h1 className="text-6xl font-bold text-slate-900 dark:text-white mb-2">
          404
        </h1>
        
        <h2 className="text-2xl font-semibold text-slate-700 dark:text-slate-200 mb-4">
          {t('notFound.title')}
        </h2>
        
        <p className="text-slate-600 dark:text-slate-400 mb-8 max-w-md mx-auto">
          {t('notFound.description')}
        </p>
        
        <Link to="/">
          <Button
            color="primary"
            size="lg"
            className="font-semibold"
          >
            {t('notFound.backHome')}
          </Button>
        </Link>
      </div>
    </div>
  );
}
