// UI Dropdown Menu components placeholder
// TODO: Install shadcn/ui or implement these components
// For now, these are basic implementations

"use client";

import { useState, createContext, useContext, useEffect, useRef } from "react";

const DropdownContext = createContext<{
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}>({ isOpen: false, setIsOpen: () => {} });

export function DropdownMenu({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    
    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      return () => document.removeEventListener("mousedown", handleClickOutside);
    }
  }, [isOpen]);
  
  return (
    <DropdownContext.Provider value={{ isOpen, setIsOpen }}>
      <div ref={dropdownRef} className="relative">
        {children}
      </div>
    </DropdownContext.Provider>
  );
}

export function DropdownMenuTrigger({ 
  children, 
  className = "" 
}: { 
  children: React.ReactNode; 
  className?: string;
}) {
  const { isOpen, setIsOpen } = useContext(DropdownContext);
  
  return (
    <button 
      onClick={() => setIsOpen(!isOpen)}
      className={className}
    >
      {children}
    </button>
  );
}

export function DropdownMenuContent({ 
  children, 
  align = "start", 
  className = "" 
}: { 
  children: React.ReactNode; 
  align?: "start" | "end"; 
  className?: string;
}) {
  const { isOpen } = useContext(DropdownContext);
  
  if (!isOpen) return null;
  
  return (
    <div 
      className={`absolute top-full mt-2 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-50 ${
        align === "end" ? "right-0" : "left-0"
      } ${className}`}
    >
      {children}
    </div>
  );
}

export function DropdownMenuItem({ 
  children, 
  onClick, 
  className = "" 
}: { 
  children: React.ReactNode; 
  onClick?: () => void; 
  className?: string;
}) {
  const { setIsOpen } = useContext(DropdownContext);
  
  return (
    <button
      onClick={() => {
        onClick?.();
        setIsOpen(false);
      }}
      className={`w-full text-left px-4 py-2 text-sm text-gray-900 hover:bg-gray-100 flex items-center ${className}`}
    >
      {children}
    </button>
  );
}

export function DropdownMenuSeparator() {
  return <div className="h-px bg-gray-200 my-1" />;
}
