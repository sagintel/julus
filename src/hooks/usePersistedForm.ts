import { useEffect, useRef } from 'react';
import { useForm, type UseFormReturn, type DefaultValues, type FieldValues } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { type ZodSchema } from 'zod';

export function usePersistedForm<T extends FieldValues>(
  storageKey: string,
  schema: ZodSchema<T>,
  defaultValues: DefaultValues<T>
): UseFormReturn<T> {
  const savedData = typeof window !== 'undefined' ? localStorage.getItem(storageKey) : null;
  const initialValues = savedData ? JSON.parse(savedData) : defaultValues;

  const form = useForm<T>({
    resolver: zodResolver(schema as any) as any,
    defaultValues: initialValues as any,
    mode: 'onChange',
  });

  const { watch } = form;
  const timerRef = useRef<any>(null);

  useEffect(() => {
    const subscription = watch((value) => {
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => {
        localStorage.setItem(storageKey, JSON.stringify(value));
      }, 500);
    });
    return () => {
      subscription.unsubscribe();
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [watch, storageKey]);

  return form;
}
