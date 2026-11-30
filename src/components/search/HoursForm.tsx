import { useState, type FormEvent } from 'react';
import { HOURS_RANGE } from '../../lib/config';
import { Button } from '../ui/Button';
import { TextInput } from '../ui/TextInput';

interface Props {
  loading: boolean;
  apiError: string | null;
  onSubmit: (hours: number) => void;
}

export function HoursForm({ loading, apiError, onSubmit }: Props) {
  const [value, setValue] = useState('');
  const [validationError, setValidationError] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const hours = Number(value);
    const { min, max } = HOURS_RANGE;

    if (!Number.isInteger(hours) || hours < min || hours > max) {
      setValidationError(`Podaj całkowitą liczbę godzin od ${min} do ${max}.`);
      return;
    }
    setValidationError(null);
    onSubmit(hours);
  };

  const error = validationError ?? apiError;

  return (
        <form onSubmit={handleSubmit} className="flex w-full flex-col items-center gap-3 md:gap-6">
          <TextInput
            type="number"
            inputMode="numeric"
            placeholder="np. 2"
            value={value}
            onChange={(e) => setValue(e.target.value)}
          />
          {error && <p className="text-xs text-danger md:text-sm">{error}</p>}
          <Button type="submit" disabled={loading}>
            {loading ? 'Szukam…' : 'Wyszukaj'}
          </Button>
        </form>
  );
}