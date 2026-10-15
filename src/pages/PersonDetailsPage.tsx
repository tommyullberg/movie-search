import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { AlertCircle, ArrowLeft, Loader2 } from 'lucide-react';
import { PersonDetails } from '../components/person/PersonDetails';
import { Alert, AlertDescription, AlertTitle } from '../components/ui/alert';
import { Button } from '../components/ui/button';
import { useSearchContext } from '../contexts/SearchContext';
import { usePersonDetails } from '../hooks';
import {
  onAnimationComplete,
  onAnimationStart,
  transition,
  variants,
} from '../utils/pageAnimations';

export default function PersonDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const personId = id && /^\d+$/.test(id) ? Number(id) : null;
  const { goBackToSearch, recordCurrentDetailTitle } = useSearchContext();
  const { data: personData, isLoading, isError, error } = usePersonDetails(personId);

  useEffect(() => {
    if (personData) {
      recordCurrentDetailTitle('person', personData.id, personData.name);
    }
  }, [personData, recordCurrentDetailTitle]);

  return (
    <motion.div
      className="w-full pb-12"
      variants={variants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={transition}
      custom="right"
      onAnimationStart={onAnimationStart}
      onAnimationComplete={onAnimationComplete}
    >
      <div className="mb-4">
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={goBackToSearch}
          className="inline-flex items-center gap-2 rounded-lg font-semibold"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to search</span>
        </Button>
      </div>

      {personId === null ? (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" aria-hidden="true" />
          <AlertTitle>Invalid person ID</AlertTitle>
          <AlertDescription>The requested person URL is not valid.</AlertDescription>
        </Alert>
      ) : isLoading ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-border bg-card p-16 text-center shadow-sm">
          <Loader2 className="h-8 w-8 animate-spin text-primary mb-3" aria-hidden="true" />
          <p className="text-sm font-semibold text-muted-foreground">Loading person details...</p>
        </div>
      ) : isError || !personData ? (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" aria-hidden="true" />
          <AlertTitle>Could not load person details</AlertTitle>
          <AlertDescription>
            {error instanceof Error ? error.message : 'The person could not be found.'}
          </AlertDescription>
        </Alert>
      ) : (
        <div className="rounded-2xl border border-border bg-card shadow-lg overflow-hidden">
          <PersonDetails personData={personData} />
        </div>
      )}
    </motion.div>
  );
}
