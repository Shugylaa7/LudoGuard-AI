import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import {
    ShieldCheck,
    AlertTriangle,
    TrendingUp,
    Activity,
    Zap,
    History,
    Languages
} from 'lucide-react';
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    AreaChart,
    Area
} from 'recharts';

const RiskDashboard = () => {
    const { t, i18n } = useTranslation();
    const [riskScore, setRiskScore] = useState(15);
    const [history, setHistory] = useState([
        { time: '00:00', score: 10 },
        { time: '01:00', score: 12 },
        { time: '02:00', score: 15 },
    ]);
    const [metrics, setMetrics] = useState({
        velocity: 5,
        erosion: 10,
        sentiment: 8
    });

    const changeLanguage = (lng) => {
        i18n.changeLanguage(lng);
    };

    const simulateBehavior = (type) => {
        let newScore, newMetrics;
        const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

        if (type === 'aggressive') {
            newScore = 88;
            newMetrics = { velocity: 85, erosion: 70, sentiment: 92 };
        } else if (type === 'night_p2p') {
            newScore = 72;
            newMetrics = { velocity: 90, erosion: 40, sentiment: 45 };
        } else {
            newScore = 15;
            newMetrics = { velocity: 5, erosion: 10, sentiment: 8 };
        }

        setRiskScore(newScore);
        setMetrics(newMetrics);
        setHistory(prev => [...prev.slice(-9), { time, score: newScore }]);
    };

    const getRiskColor = () => {
        if (riskScore > 80) return '#ef4444';
        if (riskScore > 50) return '#f59e0b';
        return '#10b981';
    };

    return (
        <div className="min-h-screen p-4 md:p-8 max-w-7xl mx-auto">
            {/* Header */}
            <header className="flex flex-col md:flex-row justify-between items-center mb-10 gap-6">
                <div className="flex items-center gap-3">
                    <div className="p-3 bg-indigo-600 rounded-xl glass">
                        <ShieldCheck className="w-8 h-8 text-white" />
                    </div>
                    <h1 className="text-3xl font-bold tracking-tight text-white">
                        {t('dashboard.title')}
                    </h1>
                </div>

                <div className="flex items-center gap-2 glass p-2">
                    <Languages className="w-5 h-5 mr-2 opacity-60" />
                    {['RU', 'KZ', 'EN', 'TR'].map(lang => (
                        <button
                            key={lang}
                            onClick={() => changeLanguage(lang.toLowerCase())}
                            className={`px-3 py-1 rounded-lg transition-all ${i18n.language === lang.toLowerCase()
                                    ? 'bg-white text-black font-bold'
                                    : 'hover:bg-white/10 text-white/70'
                                }`}
                        >
                            {lang}
                        </button>
                    ))}
                </div>
            </header>

            {/* Hero Stats */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
                <div className={`col-span-1 lg:col-span-2 glass p-6 flex flex-col justify-center relative overflow-hidden ${riskScore > 85 ? 'risk-high risk-glow' : ''}`}>
                    <div className="flex justify-between items-start mb-4">
                        <div>
                            <p className="text-white/60 uppercase text-xs font-bold tracking-widest">{t('dashboard.risk_level')}</p>
                            <h2 className="text-6xl font-black mt-2" style={{ color: getRiskColor() }}>
                                {riskScore}%
                            </h2>
                        </div>
                        <Activity className="w-12 h-12 opacity-20" />
                    </div>

                    <div className="w-full bg-white/10 h-3 rounded-full overflow-hidden">
                        <div
                            className="h-full transition-all duration-1000 ease-out"
                            style={{ width: `${riskScore}%`, backgroundColor: getRiskColor() }}
                        />
                    </div>

                    {riskScore > 85 && (
                        <div className="mt-6 p-4 bg-red-500/20 border border-red-500/30 rounded-xl animate-pulse-slow">
                            <div className="flex gap-3 text-red-400">
                                <AlertTriangle className="w-6 h-6 flex-shrink-0" />
                                <p className="font-bold">{t('dashboard.warning')}</p>
                            </div>
                        </div>
                    )}
                </div>

                <div className="glass p-6">
                    <h3 className="text-white/60 uppercase text-xs font-bold tracking-widest mb-6">{t('dashboard.status')}</h3>
                    <div className="space-y-6">
                        <div className="flex justify-between items-center">
                            <div className="flex items-center gap-3">
                                <div className="w-2 h-2 rounded-full animate-pulse bg-green-500" />
                                <span className="text-white/80">{t('dashboard.active')}</span>
                            </div>
                            <Activity className="text-white/40" />
                        </div>
                        <div className="h-px bg-white/10" />
                        <div className="flex justify-between items-center">
                            <span className="text-white/60">{t('dashboard.risk_score')}</span>
                            <span className="font-mono text-xl">{riskScore || '--'}</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                {/* Chart */}
                <div className="lg:col-span-3 glass p-6 h-[400px]">
                    <h3 className="text-white/60 uppercase text-xs font-bold tracking-widest mb-6">Real-Time Risk Analysis</h3>
                    <ResponsiveContainer width="100%" height="85%">
                        <AreaChart data={history}>
                            <defs>
                                <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor={getRiskColor()} stopOpacity={0.3} />
                                    <stop offset="95%" stopColor={getRiskColor()} stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                            <XAxis dataKey="time" stroke="#ffffff40" fontSize={12} tickLine={false} axisLine={false} />
                            <YAxis stroke="#ffffff40" fontSize={12} tickLine={false} axisLine={false} domain={[0, 100]} />
                            <Tooltip
                                contentStyle={{ backgroundColor: '#1a1a1e', border: '1px solid #ffffff20', borderRadius: '12px' }}
                                itemStyle={{ color: '#fff' }}
                            />
                            <Area
                                type="monotone"
                                dataKey="score"
                                stroke={getRiskColor()}
                                strokeWidth={3}
                                fillOpacity={1}
                                fill="url(#colorScore)"
                                animationDuration={1500}
                            />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>

                {/* Sidebar Controls */}
                <div className="lg:col-span-1 space-y-6">
                    <div className="glass p-6">
                        <h3 className="text-white/60 uppercase text-xs font-bold tracking-widest mb-6">{t('dashboard.sim_behavior')}</h3>
                        <div className="space-y-3">
                            <button
                                onClick={() => simulateBehavior('aggressive')}
                                className="w-full p-4 bg-white/5 hover:bg-red-500/20 border border-white/10 hover:border-red-500/30 rounded-xl transition-all flex items-center justify-between group"
                            >
                                <span className="font-semibold">{t('dashboard.agg_gambling')}</span>
                                <TrendingUp className="w-5 h-5 text-white/20 group-hover:text-red-400" />
                            </button>
                            <button
                                onClick={() => simulateBehavior('night_p2p')}
                                className="w-full p-4 bg-white/5 hover:bg-amber-500/20 border border-white/10 hover:border-amber-500/30 rounded-xl transition-all flex items-center justify-between group"
                            >
                                <span className="font-semibold">{t('dashboard.night_p2p')}</span>
                                <History className="w-5 h-5 text-white/20 group-hover:text-amber-400" />
                            </button>
                            <button
                                onClick={() => simulateBehavior('normal')}
                                className="w-full p-3 text-white/40 hover:text-white transition-colors"
                            >
                                {t('dashboard.normal')}
                            </button>
                        </div>
                    </div>

                    <div className="glass p-6">
                        <h3 className="text-white/60 uppercase text-xs font-bold tracking-widest mb-6">Detailed Metrics</h3>
                        <div className="space-y-4">
                            <div>
                                <div className="flex justify-between text-sm mb-1">
                                    <span className="text-white/80">{t('metrics.velocity')}</span>
                                    <span>{metrics.velocity}%</span>
                                </div>
                                <div className="w-full bg-white/5 h-1.5 rounded-full">
                                    <div className="bg-blue-500 h-full rounded-full transition-all duration-1000" style={{ width: `${metrics.velocity}%` }} />
                                </div>
                            </div>
                            <div>
                                <div className="flex justify-between text-sm mb-1">
                                    <span className="text-white/80">{t('metrics.erosion')}</span>
                                    <span>{metrics.erosion}%</span>
                                </div>
                                <div className="w-full bg-white/5 h-1.5 rounded-full">
                                    <div className="bg-purple-500 h-full rounded-full transition-all duration-1000" style={{ width: `${metrics.erosion}%` }} />
                                </div>
                            </div>
                            <div>
                                <div className="flex justify-between text-sm mb-1">
                                    <span className="text-white/80">{t('metrics.sentiment')}</span>
                                    <span>{metrics.sentiment}%</span>
                                </div>
                                <div className="w-full bg-white/5 h-1.5 rounded-full">
                                    <div className="bg-pink-500 h-full rounded-full transition-all duration-1000" style={{ width: `${metrics.sentiment}%` }} />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default RiskDashboard;
