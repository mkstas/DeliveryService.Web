'use client';

import { cn } from 'cn';
import { Slider as SliderPrimitive } from '@base-ui/react/slider';

type RangeSliderProps = {
  min: number;
  max: number;
  step?: number;
  value: [number, number];
  onValueChange: (value: [number, number]) => void;
  fromLabel?: string;
  toLabel?: string;
  className?: string;
};

function RangeSlider({
  min,
  max,
  step = 1,
  value,
  onValueChange,
  fromLabel = 'Минимальная цена',
  toLabel = 'Максимальная цена',
  className,
}: RangeSliderProps) {
  return (
    <SliderPrimitive.Root
      data-slot='slider'
      min={min}
      max={max}
      step={step}
      minStepsBetweenValues={1}
      value={value}
      onValueChange={next => onValueChange([next[0], next[1]])}
      className={cn('relative flex w-full touch-none items-center select-none', className)}
    >
      <SliderPrimitive.Control data-slot='slider-control' className='relative flex h-5 w-full items-center'>
        <SliderPrimitive.Track
          data-slot='slider-track'
          className='relative h-1.5 w-full grow overflow-hidden rounded-full bg-secondary'
        >
          <SliderPrimitive.Indicator data-slot='slider-indicator' className='absolute h-full bg-primary' />
        </SliderPrimitive.Track>
        <SliderPrimitive.Thumb
          index={0}
          data-slot='slider-thumb'
          getAriaLabel={index => (index === 0 ? fromLabel : toLabel)}
          getAriaValueText={formattedValue => `${formattedValue} руб.`}
          className='block size-4 rounded-full border border-primary/50 bg-background shadow-sm transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50'
        />
        <SliderPrimitive.Thumb
          index={1}
          data-slot='slider-thumb'
          getAriaLabel={index => (index === 0 ? fromLabel : toLabel)}
          getAriaValueText={formattedValue => `${formattedValue} руб.`}
          className='block size-4 rounded-full border border-primary/50 bg-background shadow-sm transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50'
        />
      </SliderPrimitive.Control>
    </SliderPrimitive.Root>
  );
}

export { RangeSlider };
