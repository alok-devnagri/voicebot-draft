'use client';

import {
    CheckCircleIcon
} from '@heroicons/react/24/outline';

export default function FinanceDashboard() {
    return (
        <>
            <HomeWrapper>

                <CallAnalytics />
            </HomeWrapper>
        </>
    );
}

import {
    PhoneIcon,
    ClockIcon,
    FaceSmileIcon
} from '@heroicons/react/24/outline';
import HomeWrapper from '../../components/wrapper/HomeWrapper';

function CallAnalytics() {
    const data = {
        calls: 657,
        connected: 650,
        total_mins: "11h 28m 32s",
        total_mins_derived: { formatted: "18h 20m", raw_minutes: 1100 },
        avg_handling_time: 64,
        sentiment: { positive: 96, negative: 20, neutral: 541 }
    };

    const connectionRate = Math.round((data.connected / data.calls) * 100);
    const totalSentiment =
        data.sentiment.positive +
        data.sentiment.negative +
        data.sentiment.neutral;

    return (
        <div className="min-h-screen bg-gray-50 p-8">
            <div className="max-w-7xl mx-auto">
                <div className="mb-12">
                    <h1 className="text-4xl font-bold text-gray-900 mb-2">Call Analytics</h1>
                    <p className="text-gray-500">Real-time performance overview</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    <div className="bg-white border border-blue-200 rounded-lg p-6 shadow-sm hover:shadow transition">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-gray-600 font-medium">Total Calls</h3>
                            <PhoneIcon className="w-6 h-6 text-blue-500" />
                        </div>
                        <p className="text-3xl font-bold text-gray-900">{data.calls}</p>
                        <p className="text-sm text-gray-500 mt-2">Inbound & Outbound</p>
                    </div>

                    <div className="bg-white border border-green-200 rounded-lg p-6 shadow-sm hover:shadow transition">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-gray-600 font-medium">Connected</h3>
                            <CheckCircleIcon className="w-6 h-6 text-green-500" />
                        </div>
                        <p className="text-3xl font-bold text-gray-900">{data.connected}</p>
                        <p className="text-sm text-green-600 mt-2">{connectionRate}% Connection Rate</p>
                    </div>

                    <div className="bg-white border border-purple-200 rounded-lg p-6 shadow-sm hover:shadow transition">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-gray-600 font-medium">Avg Handle Time</h3>
                            <ClockIcon className="w-6 h-6 text-purple-500" />
                        </div>
                        <p className="text-3xl font-bold text-gray-900">{data.avg_handling_time}s</p>
                        <p className="text-sm text-gray-500 mt-2">Per call</p>
                    </div>

                    <div className="bg-white border border-amber-200 rounded-lg p-6 shadow-sm hover:shadow transition">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-gray-600 font-medium">Total Duration</h3>
                            <ClockIcon className="w-6 h-6 text-amber-500" />
                        </div>
                        <p className="text-3xl font-bold text-gray-900">{data.total_mins_derived.formatted}</p>
                        <p className="text-sm text-gray-500 mt-2">{data.total_mins} recorded</p>
                    </div>
                </div>

                <div className="bg-white border border-gray-200 rounded-lg p-8 shadow-sm">
                    <div className="flex items-center mb-6">
                        <FaceSmileIcon className="w-6 h-6 text-gray-600 mr-3" />
                        <h2 className="text-xl font-bold text-gray-900">Sentiment Analysis</h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="flex flex-col">
                            <div className="flex items-center justify-between mb-3">
                                <span className="text-gray-600 font-medium">Positive</span>
                                <span className="text-2xl font-bold text-green-600">{data.sentiment.positive}</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2">
                                <div
                                    className="bg-green-500 h-2 rounded-full"
                                    style={{ width: `${(data.sentiment.positive / totalSentiment) * 100}%` }}
                                />
                            </div>
                            <p className="text-xs text-gray-500 mt-2">
                                {Math.round((data.sentiment.positive / totalSentiment) * 100)}% of total
                            </p>
                        </div>

                        <div className="flex flex-col">
                            <div className="flex items-center justify-between mb-3">
                                <span className="text-gray-600 font-medium">Neutral</span>
                                <span className="text-2xl font-bold text-blue-600">{data.sentiment.neutral}</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2">
                                <div
                                    className="bg-blue-500 h-2 rounded-full"
                                    style={{ width: `${(data.sentiment.neutral / totalSentiment) * 100}%` }}
                                />
                            </div>
                            <p className="text-xs text-gray-500 mt-2">
                                {Math.round((data.sentiment.neutral / totalSentiment) * 100)}% of total
                            </p>
                        </div>

                        <div className="flex flex-col">
                            <div className="flex items-center justify-between mb-3">
                                <span className="text-gray-600 font-medium">Negative</span>
                                <span className="text-2xl font-bold text-red-600">{data.sentiment.negative}</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2">
                                <div
                                    className="bg-red-500 h-2 rounded-full"
                                    style={{ width: `${(data.sentiment.negative / totalSentiment) * 100}%` }}
                                />
                            </div>
                            <p className="text-xs text-gray-500 mt-2">
                                {Math.round((data.sentiment.negative / totalSentiment) * 100)}% of total
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
