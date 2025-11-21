import React, { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon } from 'lucide-react';
import { cn } from '../../lib/utils';

interface DatePickerProps {
  date?: Date;
  setDate?: (date: Date | undefined) => void;
  className?: string;
  placeholder?: string;
  minDate?: Date;
}

export const DatePicker: React.FC<DatePickerProps> = ({ 
  date, 
  setDate, 
  className, 
  placeholder = "Pick a date",
  minDate 
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [viewDate, setViewDate] = useState(date || new Date());
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if(date) setViewDate(date);
  }, [date]);

  // Calendar Logic
  const getDaysInMonth = (year: number, month: number) => new Date(year, month + 1, 0).getDate();
  const getFirstDayOfMonth = (year: number, month: number) => new Date(year, month, 1).getDay();

  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();
  
  const daysInMonth = getDaysInMonth(year, month);
  const firstDay = getFirstDayOfMonth(year, month);
  
  const days = [];
  for (let i = 0; i < firstDay; i++) {
    days.push(null);
  }
  for (let i = 1; i <= daysInMonth; i++) {
    days.push(i);
  }

  const handlePrevMonth = () => setViewDate(new Date(year, month - 1, 1));
  const handleNextMonth = () => setViewDate(new Date(year, month + 1, 1));
  
  const handleSelectDate = (day: number) => {
    const newDate = new Date(year, month, day);
    setDate?.(newDate);
    setIsOpen(false);
  };

  const monthNames = ["January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  const formatDate = (d: Date) => {
      return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  }

  return (
    <div className={cn("relative w-full", className)} ref={containerRef}>
       <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
         className={cn(
          "flex h-12 w-full items-center justify-start gap-2 rounded-md border border-transparent bg-gray-50 px-3 py-2 text-sm ring-offset-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-[#0A66FF] focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 transition-all hover:bg-white hover:shadow-sm focus:bg-white text-left",
          !date && "text-gray-500",
          date && "text-gray-900",
          isOpen && "bg-white ring-2 ring-[#0A66FF] ring-offset-2 shadow-sm",
          className
        )}
      >
        <CalendarIcon className="h-4 w-4 text-[#0A66FF]" />
        <span className="truncate">{date ? formatDate(date) : placeholder}</span>
      </button>

      {isOpen && (
        <div className="absolute z-50 mt-1 w-[280px] rounded-xl border border-gray-100 bg-white p-4 shadow-xl animate-in fade-in zoom-in-95 slide-in-from-top-2 left-0 md:left-auto">
          <div className="flex items-center justify-between mb-4">
             <button onClick={handlePrevMonth} className="p-1 hover:bg-gray-100 rounded-full text-gray-600 transition-colors"><ChevronLeft className="h-4 w-4" /></button>
             <div className="font-semibold text-sm text-gray-900">{monthNames[month]} {year}</div>
             <button onClick={handleNextMonth} className="p-1 hover:bg-gray-100 rounded-full text-gray-600 transition-colors"><ChevronRight className="h-4 w-4" /></button>
          </div>
          <div className="grid grid-cols-7 gap-1 text-center text-xs mb-2 text-gray-400 font-medium">
            {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map(d => <div key={d}>{d}</div>)}
          </div>
          <div className="grid grid-cols-7 gap-1">
            {days.map((day, idx) => {
              if (day === null) return <div key={`empty-${idx}`} />;
              
              const currentDayDate = new Date(year, month, day);
              const isSelected = date && date.getDate() === day && date.getMonth() === month && date.getFullYear() === year;
              const isToday = new Date().getDate() === day && new Date().getMonth() === month && new Date().getFullYear() === year;
              const isDisabled = minDate && currentDayDate < new Date(minDate.setHours(0,0,0,0));

              return (
                <button
                  key={day}
                  disabled={isDisabled}
                  onClick={() => handleSelectDate(day)}
                  className={cn(
                    "h-8 w-8 rounded-full flex items-center justify-center text-sm transition-all",
                    isSelected && "bg-[#0A66FF] text-white hover:bg-[#0A66FF] shadow-md",
                    !isSelected && !isDisabled && "hover:bg-blue-50 hover:text-[#0A66FF] text-gray-700",
                    !isSelected && isToday && "border border-[#0A66FF] text-[#0A66FF] font-semibold",
                    isDisabled && "text-gray-300 cursor-not-allowed hover:bg-transparent"
                  )}
                >
                  {day}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};