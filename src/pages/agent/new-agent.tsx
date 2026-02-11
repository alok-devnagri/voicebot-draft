
const NewAgent = () => {
    return (
        <>
            <VoicebotAgentConfiguration />
        </>
    )
}

export default NewAgent;





import { useState } from 'react';
import { PresentationChartLineIcon, PlusIcon } from '@heroicons/react/24/outline';
import AutoComplete from '../../ui/autocomplete/Autocomplete';

function VoicebotAgentConfiguration() {
    const [selectedAgentType, setSelectedAgentType] = useState('');
    const [botName, setBotName] = useState('');
    const [industry, setIndustry] = useState('');
    const [languages, setLanguages] = useState([{ language: '', voice: '' }]);

    const agentTypes = [
        {
            id: 'sales',
            title: 'Sales & Marketing Agent',
            icon: PresentationChartLineIcon
        },
        {
            id: 'support',
            title: 'Support Agent',
            icon: PresentationChartLineIcon
        }
    ];

    const industries = [
        'Technology',
        'Healthcare',
        'Finance',
        'Retail',
        'Education',
        'Real Estate',
        'Automotive',
        'Hospitality'
    ];

    const languageOptions = [
        'English',
        'Hindi',
        'Tamil',
        'German - Deutsche',
        'Spanish',
        'French'
    ];

    const voiceOptions = [
        'Male Voice 1',
        'Male Voice 2',
        'Female Voice 1',
        'Female Voice 2',
        'Neutral Voice'
    ];

    const addLanguageVoice = () => {
        setLanguages([...languages, { language: '', voice: '' }]);
    };

    const updateLanguage = (index: number, field: string, value: string) => {
        const newLanguages = [...languages] as any;
        newLanguages[index][field] = value;
        setLanguages(newLanguages);
    };

    const handleCreateAgent = () => {
        console.log({
            agentType: selectedAgentType,
            botName,
            industry,
            languages
        });
        alert('Agent created successfully!');
    };

    return (
        <div className="min-h-screen bg-gray-50 p-8">
            <div className="max-w-5xl mx-auto">
                <div className=" flex flex-wrap gap-6 mb-8 bg-white p-4 rounded">
                    {agentTypes.map((agent) => (
                        <button
                            key={agent.id}
                            onClick={() => setSelectedAgentType(agent.id)}
                            className={`bg-white rounded-xl min-w-[250px] p-3 border-2 transition-all hover:shadow-md ${selectedAgentType === agent.id
                                ? 'border-blue-500 shadow-md'
                                : 'border-gray-200'
                                }`}
                        >
                            <agent.icon className="w-7 h-7 text-blue-600 mx-auto mb-2" />
                            <h3 className="text-medium font-semibold text-gray-800 text-center">
                                {agent.title}
                            </h3>
                        </button>
                    ))}
                </div>

                {selectedAgentType && (
                    <div className="bg-white rounded-xl p-8 shadow-sm">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                            <div>
                                <label className="block text-sm font-semibold text-gray-900 mb-2">
                                    Bot Name <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    placeholder="Agent Name"
                                    value={botName}
                                    onChange={(e) => setBotName(e.target.value)}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-900 mb-2">
                                    Industry <span className="text-red-500">*</span>
                                </label>
                                <AutoComplete
                                    options={industries}
                                    value={industry}
                                    onChange={(val: any) => setIndustry(val)}
                                    placeholder="Select Industry"
                                />

                            </div>
                        </div>

                        {/* Language & Voice Section */}
                        <div className="mb-6">
                            <h4 className="text-sm font-semibold text-gray-900 mb-4">
                                Language & Voice
                            </h4>
                            {languages.map((lang, index) => (
                                <div key={index} className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                                    <AutoComplete
                                        options={languageOptions}
                                        value={lang.language}
                                        onChange={(val: any) => updateLanguage(index, "language", val)}
                                        placeholder="Select Language"
                                    />
                                    <AutoComplete
                                        options={voiceOptions}
                                        value={lang.voice}
                                        onChange={(val: any) => updateLanguage(index, 'voice', val)}
                                        placeholder="Select Voice"
                                    />

                                </div>
                            ))}

                            <button
                                onClick={addLanguageVoice}
                                className="flex items-center gap-2 text-blue-600 font-medium hover:text-blue-700 transition-colors mt-2"
                            >
                                <PlusIcon className="w-5 h-5" />
                                Add Another Language / Voice
                            </button>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex justify-center gap-4 pt-6">
                            <button
                                onClick={() => setSelectedAgentType('')}
                                className="px-8 py-3 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleCreateAgent}
                                className="px-8 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
                            >
                                Create Agent
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}