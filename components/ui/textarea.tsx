import * as React from 'react';

import { fieldStyles } from '@/components/ui/input';
import { cn } from '@/lib/utils';

export type TextareaProps = React.ComponentProps<'textarea'>;

function Textarea({ className, ...props }: TextareaProps) {
  return (
    <textarea
      className={cn(fieldStyles, 'thin-scroll min-h-36 resize-y py-3.5 leading-relaxed', className)}
      {...props}
    />
  );
}

export { Textarea };
