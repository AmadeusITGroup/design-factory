import { useState, type ChangeEvent } from 'react';
import { useSearchParams } from 'react-router';

export function useInputRouteState() {
  const [searchParams] = useSearchParams();
  const [value, setValue] = useState('');
  const [touched, setTouched] = useState(false);
  return {
    value,
    invalid: touched && value.length > 0 && value.length < 3,
    disabled: searchParams.get('disabled') === 'true',
    readOnly: searchParams.get('readonly') === 'true',
    onChange: (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setValue(event.currentTarget.value),
    onBlur: () => setTouched(true)
  };
}
