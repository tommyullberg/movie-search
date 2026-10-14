import { useEffect } from 'react';
import { Loader2 } from 'lucide-react';
import { Dialog, DialogContent } from '../ui/dialog';
import { PersonDetails } from './PersonDetails';
import { useSearchContext } from '../../contexts/SearchContext';
import { usePersonDetails } from '../../hooks';

export interface PersonModalProps {
  personId: number;
  isOpen: boolean;
  closeModal: () => void;
}

export function PersonModal({ personId, isOpen, closeModal }: PersonModalProps) {
  const { updatePersonData } = useSearchContext();
  const { data: personData, isLoading } = usePersonDetails(personId > 0 ? personId : null);

  useEffect(() => {
    if (personData) {
      updatePersonData(personData);
    }
  }, [personData, updatePersonData]);

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && closeModal()}>
      <DialogContent className="sm:w-[94vw] sm:max-w-4xl lg:max-w-5xl">
        {isLoading || !personData ? (
          <div className="flex flex-col items-center justify-center p-16 text-center">
            <Loader2 className="h-8 w-8 animate-spin text-primary mb-3" aria-hidden="true" />
            <p className="text-sm font-semibold text-muted-foreground">Loading person details...</p>
          </div>
        ) : (
          <PersonDetails personData={personData} onClose={closeModal} />
        )}
      </DialogContent>
    </Dialog>
  );
}
