"use client";

import { Listbox } from "@headlessui/react";
import { ChevronDown } from "lucide-react";

type SelectProps = {
  value: string;
  onChange: (value: string) => void;
  options: string[];
  placeholder: string;
};

export default function Select({
  value,
  onChange,
  options,
  placeholder,
}: SelectProps) {
  return (
    <Listbox value={value} onChange={onChange}>
      <div className="relative">
        <Listbox.Button className="w-full flex items-center justify-between px-5 py-4 text-lg bg-brand-cream text-brand-bg text-left">
          {" "}
          <span className={value ? "" : "text-brand-bg/50"}>
            {value || placeholder}
          </span>
          <ChevronDown className="w-4 h-4 shrink-0 ml-2" />
        </Listbox.Button>
        <Listbox.Options className="absolute z-10 mt-1 w-full bg-brand-cream text-brand-bg shadow-lg max-h-60 overflow-auto">
          {options.map((opt) => (
            <Listbox.Option
              key={opt}
              value={opt}
              className={({ active }) =>
                `px-5 py-4 text-lg cursor-pointer whitespace-normal ${
                  active ? "bg-brand-gold/20" : ""
                }`
              }
            >
              {opt}
            </Listbox.Option>
          ))}
        </Listbox.Options>
      </div>
    </Listbox>
  );
}
