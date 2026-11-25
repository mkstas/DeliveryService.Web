import * as React from 'react';
import { cn } from 'cn';
import { SearchIcon } from 'lucide-react';
import { Input } from './input';

type SearchInputProps = Omit<React.ComponentProps<typeof Input>, 'type'>;

/**
 * Text input with a leading search icon and no native clear ("×") button.
 */
function SearchInput({ className, ...props }: SearchInputProps) {
  return (
    <div className={cn('relative w-full', className ?? 'sm:max-w-xs')}>
      <SearchIcon className='pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground' />
      <Input
        type='search'
        className='pl-8 [&::-ms-clear]:hidden [&::-webkit-search-cancel-button]:appearance-none [&::-webkit-search-decoration]:appearance-none'
        {...props}
      />
    </div>
  );
}

export { SearchInput };
