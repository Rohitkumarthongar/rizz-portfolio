'use client'

import { useState, useEffect } from 'react'
import { FiUsers, FiEye, FiDownload, FiTrendingUp, FiMapPin, FiClock } from 'react-icons/fi'

interface Visitor {
  id: string
  ip: string
  location: string
  device: string
  browser: string
  page: string
  timestamp: string
  duration: string
}

export default function Dashboard() {
  const [visitors, setVisitors] = useState<Visitor[]>([
    {
      id: '1',
      ip: '192.168.1.1',
      location: 'Mumbai, India',
      device: 'Desktop',
      browser: 'Chrome 120',
      page: '/projects',
      timestamp: new Date().toISOString(),
      duration: '5m 23s',
    },
    {
      id: '2',
      ip: '192.168.1.2',
      location: 'Delhi, India',
      device: 'Mobile',
      browser: 'Safari 17',
      page: '/',
      timestamp: new Date(Date.now() - 3600000).toISOString(),
      duration: '2m 45s',
    },
    {
      id: '3',
      ip: '192.168.1.3',
      location: 'Bangalore, India',
      device: 'Tablet',
      browser: 'Firefox 121',
      page: '/blog',
      timestamp: new Date(Date.now() - 7200000).toISOString(),
      duration: '8m 12s',
    },
  ])

  const [stats, setStats] = useState({
    totalVisitors: 156,
    todayVisitors: 23,
    pageViews: 487,
    resumeDownloads: 12,
  })

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Analytics Dashboard</h2>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="p-6 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 rounded-lg border border-blue-200 dark:border-blue-800">
          <div className="flex items-center justify-between mb-2">
            <FiUsers className="text-2xl text-blue-600" />
            <span className="text-xs text-green-600 font-semibold">+12%</span>
          </div>
          <p className="text-3xl font-bold text-blue-600">{stats.totalVisitors}</p>
          <p className="text-sm text-slate-600 dark:text-slate-400">Total Visitors</p>
        </div>

        <div className="p-6 bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 rounded-lg border border-green-200 dark:border-green-800">
          <div className="flex items-center justify-between mb-2">
            <FiTrendingUp className="text-2xl text-green-600" />
            <span className="text-xs text-green-600 font-semibold">+8%</span>
          </div>
          <p className="text-3xl font-bold text-green-600">{stats.todayVisitors}</p>
          <p className="text-sm text-slate-600 dark:text-slate-400">Today's Visitors</p>
        </div>

        <div className="p-6 bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 rounded-lg border border-purple-200 dark:border-purple-800">
          <div className="flex items-center justify-between mb-2">
            <FiEye className="text-2xl text-purple-600" />
            <span className="text-xs text-green-600 font-semibold">+15%</span>
          </div>
          <p className="text-3xl font-bold text-purple-600">{stats.pageViews}</p>
          <p className="text-sm text-slate-600 dark:text-slate-400">Page Views</p>
        </div>

        <div className="p-6 bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 rounded-lg border border-orange-200 dark:border-orange-800">
          <div className="flex items-center justify-between mb-2">
            <FiDownload className="text-2xl text-orange-600" />
            <span className="text-xs text-green-600 font-semibold">+5%</span>
          </div>
          <p className="text-3xl font-bold text-orange-600">{stats.resumeDownloads}</p>
          <p className="text-sm text-slate-600 dark:text-slate-400">Resume Downloads</p>
        </div>
      </div>

      {/* Recent Visitors Table */}
      <div className="mb-6">
        <h3 className="text-xl font-bold mb-4">Recent Visitors</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-700">
                <th className="text-left py-3 px-4 text-sm font-semibold text-slate-600 dark:text-slate-400">
                  IP Address
                </th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-slate-600 dark:text-slate-400">
                  Location
                </th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-slate-600 dark:text-slate-400">
                  Device
                </th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-slate-600 dark:text-slate-400">
                  Browser
                </th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-slate-600 dark:text-slate-400">
                  Page
                </th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-slate-600 dark:text-slate-400">
                  Duration
                </th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-slate-600 dark:text-slate-400">
                  Time
                </th>
              </tr>
            </thead>
            <tbody>
              {visitors.map((visitor) => (
                <tr
                  key={visitor.id}
                  className="border-b border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
                >
                  <td className="py-3 px-4 text-sm font-mono">{visitor.ip}</td>
                  <td className="py-3 px-4 text-sm">
                    <div className="flex items-center gap-2">
                      <FiMapPin className="text-primary-600" />
                      {visitor.location}
                    </div>
                  </td>
                  <td className="py-3 px-4 text-sm">{visitor.device}</td>
                  <td className="py-3 px-4 text-sm">{visitor.browser}</td>
                  <td className="py-3 px-4 text-sm">
                    <span className="px-2 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded text-xs">
                      {visitor.page}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-sm">
                    <div className="flex items-center gap-1">
                      <FiClock className="text-slate-400" />
                      {visitor.duration}
                    </div>
                  </td>
                  <td className="py-3 px-4 text-sm text-slate-600 dark:text-slate-400">
                    {formatDate(visitor.timestamp)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Top Pages */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-6 border border-slate-200 dark:border-slate-700 rounded-lg">
          <h3 className="text-lg font-bold mb-4">Top Pages</h3>
          <div className="space-y-3">
            {[
              { page: '/', views: 145, percentage: 30 },
              { page: '/projects', views: 98, percentage: 20 },
              { page: '/blog', views: 87, percentage: 18 },
              { page: '/contact', views: 76, percentage: 16 },
              { page: '/skills', views: 81, percentage: 16 },
            ].map((item, idx) => (
              <div key={idx}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="font-medium">{item.page}</span>
                  <span className="text-slate-600 dark:text-slate-400">{item.views} views</span>
                </div>
                <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2">
                  <div
                    className="bg-primary-600 h-2 rounded-full"
                    style={{ width: `${item.percentage}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="p-6 border border-slate-200 dark:border-slate-700 rounded-lg">
          <h3 className="text-lg font-bold mb-4">Traffic Sources</h3>
          <div className="space-y-4">
            {[
              { source: 'Direct', count: 89, color: 'bg-blue-600' },
              { source: 'Google Search', count: 45, color: 'bg-green-600' },
              { source: 'LinkedIn', count: 12, color: 'bg-purple-600' },
              { source: 'GitHub', count: 8, color: 'bg-orange-600' },
              { source: 'Other', count: 2, color: 'bg-slate-600' },
            ].map((item, idx) => (
              <div key={idx} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`w-3 h-3 rounded-full ${item.color}`}></div>
                  <span className="text-sm font-medium">{item.source}</span>
                </div>
                <span className="text-sm font-bold">{item.count}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Info Note */}
      <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg">
        <h4 className="font-semibold text-blue-800 dark:text-blue-200 mb-2">
          📊 Analytics Integration
        </h4>
        <p className="text-sm text-blue-700 dark:text-blue-300">
          This is a demo dashboard. To track real visitors, integrate with Google Analytics, Plausible, or build a custom tracking solution using Next.js API routes and a database.
        </p>
      </div>
    </div>
  )
}
