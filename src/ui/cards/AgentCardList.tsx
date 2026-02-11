"use client";
import { useNavigate } from "react-router-dom";

export default function AgentCardList() {
    const navigate = useNavigate();

    const languageNames: any = {
        en: "English",
        hi: "Hindi"
    };
    const agents = [
        {
            id: 1,
            uuid: "123",
            name: "voice assistant",
            status: true,
            category: { name: "Support" },
            voiceBots: [
                { language_code: "en" },
                { language_code: "hi" }
            ],
            total: 45
        },
        {
            id: 2,
            uuid: "456",
            name: "sales bot",
            status: false,
            category: { name: "Sales" },
            voiceBots: [
                { language_code: "en" }
            ],
            total: 12
        }
    ];

    const showLanguageNames = (datas: any[]) => {
        const langs = datas.map(d => languageNames[d.language_code]).filter(Boolean);
        if (langs.length === 0) return "-";
        return [...new Set(langs)].join(", ");
    };

    const cap = (name: string) => name.charAt(0).toUpperCase() + name.slice(1);

    const navigateToAgent = (uuid: string) => {
        navigate(`/agents/${uuid}`);
    };

    return (
        <div className="h-full flex flex-wrap gap-4 mt-3">
            {agents.map(agent => (
                <div
                    key={agent.id}
                    className="h-full flex cursor-pointer min-w-[236px]"
                    onClick={() => navigateToAgent(agent.uuid)}
                >
                    <div className="relative w-full h-full group">
                        <div className="rounded-xl transition-all duration-300 group-hover:bg-linear-to-r group-hover:from-blue-400 group-hover:via-purple-500 group-hover:to-pink-500 p-[2px] h-full">
                            <div className="bg-white rounded-[11px] shadow-sm p-4 w-full h-full transition-all hover:shadow-md flex flex-col justify-between">
                                <div className="flex items-start gap-3">
                                    <div className="bg-indigo-100 text-indigo-600 rounded-lg w-10 h-10 flex items-center justify-center">
                                        🎤
                                    </div>

                                    <div className="flex-1 min-w-0">
                                        <div className="flex justify-between items-start gap-2 mb-2">
                                            <p className="text-gray-900 font-semibold text-base leading-tight">
                                                {cap(agent.name)}
                                            </p>

                                            <div className="h-5 w-5 flex justify-center items-center">
                                                {agent.status ? (
                                                    <span className="text-green-700">✔</span>
                                                ) : (
                                                    <span className="text-gray-500">⛔</span>
                                                )}
                                            </div>
                                        </div>

                                        <p className="text-gray-500 text-sm leading-relaxed">
                                            {agent.category.name}
                                        </p>
                                    </div>
                                </div>

                                <div className="border-t border-gray-100 pt-3 mt-4">
                                    <div className="flex justify-between items-end text-xs">
                                        <div className="flex-1 min-w-0 mr-4">
                                            <p className="text-gray-500 mb-1">Languages</p>
                                            <p className="truncate text-gray-900">
                                                {showLanguageNames(agent.voiceBots)}
                                            </p>
                                        </div>

                                        <div className="text-right">
                                            <p className="text-gray-500 mb-1">Total Calls</p>
                                            <p className="text-gray-900 font-medium">
                                                {agent.total}
                                            </p>
                                        </div>
                                    </div>
                                </div>

                            </div>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}
