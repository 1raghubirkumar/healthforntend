import { useState } from 'react'
import './Tabs.module.css'

const Tabs = ({ tabs, defaultActiveKey, onChange, className = '' }) => {
  const [activeKey, setActiveKey] = useState(defaultActiveKey || tabs[0]?.key)

  const handleTabClick = (key) => {
    setActiveKey(key)
    if (onChange) {
      onChange(key)
    }
  }

  const activeTab = tabs.find(tab => tab.key === activeKey)

  return (
    <div className={`tabs-container ${className}`}>
      {/* Tab Headers */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => handleTabClick(tab.key)}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeKey === tab.key
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              {tab.title}
            </button>
          ))}
        </nav>
      </div>

      {/* Tab Content */}
      <div className="mt-4">
        {activeTab && activeTab.content}
      </div>
    </div>
  )
}

export default Tabs