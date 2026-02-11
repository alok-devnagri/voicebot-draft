import React, { useState, useRef, useEffect } from "react";
import { ChevronDownIcon } from "@heroicons/react/24/outline";

interface AutoCompleteProps {
    options: string[];
    value: string;
    onChange: (val: string) => void;
    placeholder?: string;
}

export default function AutoComplete({
    options,
    value,
    onChange,
    placeholder = "Select option",
}: AutoCompleteProps) {
    const [open, setOpen] = useState(false);
    const [query, setQuery] = useState("");
    const [highlight, setHighlight] = useState(0);
    const ref = useRef<HTMLDivElement>(null);

    const filtered = options.filter((opt) =>
        opt.toLowerCase().includes(query.toLowerCase())
    );

    const handleSelect = (val: string) => {
        onChange(val);
        setQuery("");
        setOpen(false);
    };

    useEffect(() => {
        const close = (e: MouseEvent) => {
            if (!ref.current?.contains(e.target as Node)) setOpen(false);
        };
        document.addEventListener("mousedown", close);
        return () => document.removeEventListener("mousedown", close);
    }, []);

    return (
        <div className="relative w-full" ref={ref}>
            <div
                className="px-4 py-3 border border-gray-300 rounded-lg flex items-center justify-between cursor-pointer bg-white"
                onClick={() => setOpen(!open)}
            >
                <span className={`text-gray-700 ${!value && "text-gray-400"}`}>
                    {value || placeholder}
                </span>
                <ChevronDownIcon
                    className={`w-5 h-5 text-gray-400 transition-transform ${open ? "rotate-180" : ""
                        }`}
                />
            </div>

            {open && (
                <div className="absolute top-full left-0 w-full bg-white shadow-lg border border-gray-200 rounded-lg mt-2 z-20">
                    <input
                        autoFocus
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        className="w-full px-3 py-2 border-b border-gray-200 outline-none"
                        placeholder="Search..."
                        onKeyDown={(e) => {
                            if (e.key === "ArrowDown")
                                setHighlight((h) => Math.min(h + 1, filtered.length - 1));
                            if (e.key === "ArrowUp")
                                setHighlight((h) => Math.max(h - 1, 0));
                            if (e.key === "Enter") handleSelect(filtered[highlight]);
                            if (e.key === "Escape") setOpen(false);
                        }}
                    />

                    <div className="max-h-56 overflow-auto">
                        {filtered.length === 0 && (
                            <p className="p-3 text-gray-500 text-sm">No options</p>
                        )}

                        {filtered.map((opt, i) => (
                            <div
                                key={opt}
                                onClick={() => handleSelect(opt)}
                                className={`px-3 py-2 cursor-pointer ${i === highlight ? "bg-blue-50" : ""
                                    } hover:bg-blue-100`}
                            >
                                {opt}
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
