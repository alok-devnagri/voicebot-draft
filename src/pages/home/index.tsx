import React, { useState } from 'react'
import AgentCardList from '../../ui/cards/AgentCardList'
import { useNavigate } from "react-router-dom";
import PrimaryButton from '../../ui/buttons/PrimaryButtons'
import { BookOpenIcon } from '@heroicons/react/16/solid'
import Divider from '../../ui/divider/Divider';


const HomePage = () => {
    const user = {
        first_name: "Alok Sahu"
    }
    return (
        <>
            <div className="container mx-auto py-4">
                <DashboardHeader user={user} />
                <Divider />
                <CallCenterDashboard />
                <Divider />
                <VoicebotAgentsDashboard />
                {/* <AgentCardList /> */}
            </div>
        </>
    )
}

export default HomePage;



"use client";


function DashboardHeader({ user }: { user: any }) {
    const navigate = useNavigate();

    return (
        <div className=" pb-2 flex items-center justify-between">
            <div>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
                    Welcome {user.first_name} !
                </h2>
                <p className="text-gray-600 mt-1">
                    Here's an overview of your voicebot agents
                </p>
            </div>

            <div>
                <PrimaryButton
                    icon={BookOpenIcon}
                    onClick={() => console.log("clicked boss")}
                >
                    Knowledge Base
                </PrimaryButton>
            </div>
        </div>
    );
}


import { PhoneIcon, CheckCircleIcon, NoSymbolIcon, MicrophoneIcon } from '@heroicons/react/24/outline';

function CallCenterDashboard() {
    const stats = [
        {
            title: 'Total Calls',
            value: '8267',
            icon: PhoneIcon,
            bgColor: 'bg-blue-100',
            iconColor: 'text-blue-600'
        },
        {
            title: 'Active Agents',
            value: '43',
            icon: CheckCircleIcon,
            bgColor: 'bg-green-100',
            iconColor: 'text-green-600'
        },
        {
            title: 'Inactive Agents',
            value: '3',
            icon: NoSymbolIcon,
            bgColor: 'bg-red-100',
            iconColor: 'text-red-600'
        },
        {
            title: 'Total Agents',
            value: '46',
            icon: MicrophoneIcon,
            bgColor: 'bg-gray-100',
            iconColor: 'text-gray-600'
        }
    ];

    return (
        <div className=" bg-gray-50 py-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 ">
                {stats.map((stat, index) => (
                    <div
                        key={index}
                        className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow"
                    >
                        <div className="flex items-start justify-between">
                            <div>
                                <p className="text-gray-500 text-sm font-medium mb-2">
                                    {stat.title}
                                </p>
                                <h2 className="text-4xl font-bold text-gray-900">
                                    {stat.value}
                                </h2>
                            </div>
                            <div className={`${stat.bgColor} p-3 rounded-xl`}>
                                <stat.icon className={`w-6 h-6 ${stat.iconColor}`} />
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

const agents = [
    {
        name: 'Nissan Meenakshi Production',
        role: 'Sales & Marketing Agent',
        languages: 'English, Tamil, Hindi',
        totalCalls: 656,
        isActive: true,
        iconBg: 'bg-indigo-100',
        iconColor: 'text-indigo-600'
    },
    {
        name: 'Jennifer',
        role: 'Support Agent',
        languages: 'English',
        totalCalls: 75,
        isActive: true,
        iconBg: 'bg-indigo-100',
        iconColor: 'text-indigo-600'
    },
    {
        name: 'Meena2',
        role: 'Sales & Marketing Agent',
        languages: 'English',
        totalCalls: 23,
        isActive: true,
        iconBg: 'bg-indigo-100',
        iconColor: 'text-indigo-600'
    },
    {
        name: 'Cx',
        role: 'Sales & Marketing Agent',
        languages: 'English, Hindi',
        totalCalls: 0,
        isActive: true,
        iconBg: 'bg-indigo-100',
        iconColor: 'text-indigo-600'
    },
    {
        name: 'Test',
        role: 'Support Agent',
        languages: 'German - Deutsche',
        totalCalls: 0,
        isActive: false,
        iconBg: 'bg-indigo-100',
        iconColor: 'text-indigo-600'
    },
    {
        name: 'Agent Sales Demo',
        role: 'Sales & Marketing Agent',
        languages: 'Hindi, English, Tamil',
        totalCalls: 0,
        isActive: true,
        iconBg: 'bg-indigo-100',
        iconColor: 'text-indigo-600'
    },
    {
        name: 'Bajaj Markets Agent',
        role: 'Sales & Marketing Agent',
        languages: 'English, Hindi',
        totalCalls: 0,
        isActive: true,
        iconBg: 'bg-indigo-100',
        iconColor: 'text-indigo-600'
    }
];



import { PlusIcon } from '@heroicons/react/24/outline';


function VoicebotAgentsDashboard() {

    const navigate = useNavigate()
    const [search, setSearch] = useState('');

    return (
        <div className="min-h-auto py-8">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="flex items-start justify-between mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900 mb-2">
                            Your Voicebot Agent(s)
                        </h1>
                        <p className="text-gray-600">
                            Select a card to configure the agent
                        </p>
                    </div>
                    <div className="mb-6 max-w-[300px]">
                        <input
                            type="text"
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                            placeholder="Search agents..."
                            className="w-[100%] p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                        />
                    </div>

                </div>


                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {/* Create Agent Card */}
                    <button className="bg-white rounded-xl p-6 border-2 border-dashed border-blue-300 hover:border-blue-400 transition-colors cursor-pointer flex flex-col items-center justify-center min-h-[170px] max-w-[300px]"
                        onClick={() => navigate('/new-agent')}
                    >
                        <PlusIcon className="w-12 h-12 text-blue-600 mb-4" />
                        <p className="text-blue-600 font-semibold text-lg">Create Agent</p>
                    </button>

                    {/* Agent Cards */}
                    {agents.map((agent, index) => (
                        <div
                            key={index}
                            className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow cursor-pointer min-h-[170px] max-w-[300px]"
                        >
                            <div className="flex items-start justify-between mb-4">
                                <div className="flex items-start gap-3 flex-1">
                                    <div className={`${agent.iconBg} p-3 rounded-lg`}>
                                        <MicrophoneIcon className={`w-6 h-6 ${agent.iconColor}`} />
                                    </div>
                                    <div className="flex-1">
                                        <h3 className="text-lg font-bold text-gray-900 mb-1 font-[17px]">
                                            {agent.name}
                                        </h3>
                                        <p className="text-sm text-gray-500">{agent.role}</p>
                                    </div>
                                </div>
                                {agent.isActive ? (
                                    <CheckCircleIcon className="w-6 h-6 text-green-500 shrink-0" />
                                ) : (
                                    <NoSymbolIcon className="w-6 h-6 text-red-500 shrink-0" />
                                )}
                            </div>

                            <div className="flex justify-between items-start pt-4 border-t border-gray-100">
                                <div>
                                    <p className="text-xs text-gray-500 mb-1">Languages</p>
                                    <p className="text-sm font-medium text-gray-900">
                                        {agent.languages}
                                    </p>
                                </div>
                                <div className="text-right">
                                    <p className="text-xs text-gray-500 mb-1">Total Calls</p>
                                    <p className="text-sm font-bold text-gray-900">
                                        {agent.totalCalls}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}