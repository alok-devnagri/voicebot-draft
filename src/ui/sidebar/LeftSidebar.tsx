import { useState } from 'react';
import {
    HomeIcon,
    Cog6ToothIcon,
    InformationCircleIcon,
    BookOpenIcon,
    PuzzlePieceIcon,
    LinkIcon,
    ChartBarIcon,
    SparklesIcon,
    Bars3Icon,
    XMarkIcon,
    ChevronDownIcon
} from '@heroicons/react/24/outline';

export default function Sidebar() {
    const [isOpen, setIsOpen] = useState(true);
    const [activeItem, setActiveItem] = useState('analytics');
    const [expandedSection, setExpandedSection] = useState('agent');

    const menuItems = [
        { id: 'dashboard', label: 'Dashboard', icon: HomeIcon, children: [] },
        {
            id: 'agent',
            label: 'Agent',
            icon: SparklesIcon,
            children: [
                { id: 'setup', label: 'Setup', icon: Cog6ToothIcon },
                { id: 'instructions', label: 'Instructions', icon: InformationCircleIcon },
                { id: 'knowledge', label: 'Knowledge Base', icon: BookOpenIcon },
                { id: 'integration', label: 'Integration', icon: PuzzlePieceIcon },
                { id: 'webhook', label: 'Webhook', icon: LinkIcon },
                { id: 'analytics', label: 'Analytics', icon: ChartBarIcon },
                { id: 'playground', label: 'Playground Live', icon: SparklesIcon }
            ]
        }
    ];

    const toggleSection = (id: any) => {
        setExpandedSection(expandedSection === id ? null : id);
    };

    return (
        <>
            <aside
                className={`${isOpen ? 'w-72' : 'w-24'
                    } bg-gradient-to-b from-slate-100 to-slate-50 border-r border-slate-200 transition-all duration-300 ease-in-out flex flex-col shadow-lg`}
            >
                <div className="p-6 flex items-center justify-between">
                    <div className={`flex items-center gap-3 ${!isOpen && 'justify-center w-full'}`}>
                        <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center shadow-md">
                            <span className="text-white font-bold text-lg">d</span>
                        </div>
                        {isOpen && (
                            <span className="text-lg font-bold text-slate-900 bg-clip-text bg-gradient-to-r from-blue-600 to-blue-500">
                                Dash
                            </span>
                        )}
                    </div>
                    {isOpen && (
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="p-2 hover:bg-slate-200 rounded-lg transition-colors"
                        >
                            <XMarkIcon className="w-5 h-5 text-slate-600" />
                        </button>
                    )}
                </div>

                {!isOpen && (
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="mx-2 p-3 hover:bg-slate-200 rounded-lg transition-colors flex justify-center"
                    >
                        <Bars3Icon className="w-5 h-5 text-slate-600" />
                    </button>
                )}

                <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
                    {menuItems.map((item) => {
                        const Icon = item.icon;
                        const isActive = activeItem === item.id;
                        const isSection = item.children.length > 0;
                        const isExpanded = expandedSection === item.id;

                        return (
                            <div key={item.id}>
                                <button
                                    onClick={() => (isSection ? toggleSection(item.id) : setActiveItem(item.id))}
                                    className={`w-full flex items-center gap-4 px-4 py-3 rounded-lg transition-all duration-200 group ${isActive && !isSection
                                        ? 'bg-gradient-to-r from-blue-100 to-blue-50 text-blue-600 shadow-md'
                                        : isSection && isExpanded
                                            ? 'bg-gradient-to-r from-blue-100 to-blue-50 text-blue-600'
                                            : 'text-slate-600 hover:bg-slate-100'
                                        }`}
                                >
                                    <Icon
                                        className={`w-5 h-5 flex-shrink-0 ${isActive || isExpanded ? 'text-blue-600' : 'text-slate-400 group-hover:text-slate-600'
                                            }`}
                                    />
                                    {isOpen && (
                                        <>
                                            <span
                                                className={`font-medium text-sm text-left flex-1 ${isActive || isExpanded ? 'text-blue-600' : 'text-slate-600'
                                                    }`}
                                            >
                                                {item.label}
                                            </span>
                                            {isSection && (
                                                <ChevronDownIcon
                                                    className={`w-4 h-4 transition-transform ${isExpanded ? 'rotate-180' : ''
                                                        }`}
                                                />
                                            )}
                                        </>
                                    )}
                                </button>

                                {isOpen && isSection && isExpanded && (
                                    <div className="mt-1 ml-4 space-y-1 border-l-2 border-slate-200 pl-2">
                                        {item.children.map((child) => {
                                            const ChildIcon = child.icon;
                                            const isChildActive = activeItem === child.id;

                                            return (
                                                <button
                                                    key={child.id}
                                                    onClick={() => setActiveItem(child.id)}
                                                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-200 text-sm ${isChildActive
                                                        ? 'bg-blue-50 text-blue-600 font-medium'
                                                        : 'text-slate-600 hover:bg-slate-100'
                                                        }`}
                                                >
                                                    <ChildIcon
                                                        className={`w-4 h-4 ${isChildActive ? 'text-blue-600' : 'text-slate-400'
                                                            }`}
                                                    />
                                                    <span>{child.label}</span>
                                                    {isChildActive && <div className="ml-auto w-1 h-4 bg-blue-600 rounded-full" />}
                                                </button>
                                            );
                                        })}
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </nav>

                <div className="p-4 border-t border-slate-200">
                    <div className="flex items-center gap-3 px-2 py-3">
                        <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full" />
                        {isOpen && (
                            <div className="min-w-0">
                                <p className="text-sm font-semibold text-slate-900 truncate">User Profile</p>
                                <p className="text-xs text-slate-500 truncate">user@example.com</p>
                            </div>
                        )}
                    </div>
                </div>
            </aside>

        </>
    );
}
