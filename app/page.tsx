'use client';

import { useState } from 'react';
import { Play, Settings, TrendingUp, Video, CheckCircle2, Clock, Zap } from 'lucide-react';

type TaskStatus = 'pending' | 'running' | 'completed';

interface Task {
  id: string;
  name: string;
  status: TaskStatus;
  progress: number;
}

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [selectedAgent, setSelectedAgent] = useState<string>('');

  const agents = [
    {
      id: 'content-analyzer',
      name: 'Content Analyzer',
      description: 'Analyze video performance and provide insights',
      icon: TrendingUp,
    },
    {
      id: 'thumbnail-optimizer',
      name: 'Thumbnail Optimizer',
      description: 'Generate and test thumbnail variations',
      icon: Video,
    },
    {
      id: 'schedule-manager',
      name: 'Schedule Manager',
      description: 'Optimize upload timing based on audience analytics',
      icon: Clock,
    },
    {
      id: 'engagement-booster',
      name: 'Engagement Booster',
      description: 'Auto-respond to comments and boost engagement',
      icon: Zap,
    },
  ];

  const runAgent = (agentId: string) => {
    setSelectedAgent(agentId);
    const agent = agents.find(a => a.id === agentId);

    const newTask: Task = {
      id: Date.now().toString(),
      name: agent?.name || 'Task',
      status: 'running',
      progress: 0,
    };

    setTasks(prev => [...prev, newTask]);

    // Simulate task progress
    let progress = 0;
    const interval = setInterval(() => {
      progress += 10;
      setTasks(prev =>
        prev.map(task =>
          task.id === newTask.id
            ? { ...task, progress, status: progress >= 100 ? 'completed' : 'running' }
            : task
        )
      );

      if (progress >= 100) {
        clearInterval(interval);
      }
    }, 500);
  };

  const clearTasks = () => {
    setTasks([]);
    setSelectedAgent('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-orange-50 dark:from-gray-900 dark:to-gray-800 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Video className="w-12 h-12 text-red-600" />
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white">
              YouTube Automation Agent
            </h1>
          </div>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Automate your YouTube workflow with intelligent AI agents
          </p>
        </div>

        {/* Agent Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {agents.map((agent) => {
            const Icon = agent.icon;
            return (
              <div
                key={agent.id}
                className={`bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 cursor-pointer transition-all hover:shadow-xl hover:scale-105 ${
                  selectedAgent === agent.id ? 'ring-4 ring-red-500' : ''
                }`}
                onClick={() => runAgent(agent.id)}
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-red-100 dark:bg-red-900 rounded-lg">
                    <Icon className="w-6 h-6 text-red-600 dark:text-red-400" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                      {agent.name}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-4">
                      {agent.description}
                    </p>
                    <button
                      className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                      onClick={(e) => {
                        e.stopPropagation();
                        runAgent(agent.id);
                      }}
                    >
                      <Play className="w-4 h-4" />
                      Run Agent
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Task Monitor */}
        {tasks.length > 0 && (
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                Active Tasks
              </h2>
              <button
                onClick={clearTasks}
                className="px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
              >
                Clear All
              </button>
            </div>
            <div className="space-y-4">
              {tasks.map((task) => (
                <div
                  key={task.id}
                  className="border border-gray-200 dark:border-gray-700 rounded-lg p-4"
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                      {task.status === 'completed' ? (
                        <CheckCircle2 className="w-5 h-5 text-green-600" />
                      ) : (
                        <Settings className="w-5 h-5 text-blue-600 animate-spin" />
                      )}
                      <span className="font-semibold text-gray-900 dark:text-white">
                        {task.name}
                      </span>
                    </div>
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      {task.progress}%
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div
                      className="bg-red-600 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${task.progress}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Features Section */}
        <div className="mt-12 bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            Automation Features
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex gap-3">
              <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0" />
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                  Analytics Tracking
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Monitor views, engagement, and subscriber growth automatically
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0" />
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                  Smart Scheduling
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Optimize upload times based on audience activity patterns
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0" />
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                  Content Insights
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Get AI-powered recommendations for titles, tags, and descriptions
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0" />
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                  Engagement Automation
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Auto-moderate and respond to comments intelligently
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
