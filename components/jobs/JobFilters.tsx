'use client'

import { useState } from 'react'

export interface JobFiltersState {
  search: string
  jobType: string[]
  remote: boolean | null
  experienceLevel: string[]
  salaryMin: number
  salaryMax: number
}

interface JobFiltersProps {
  onFilterChange: (filters: JobFiltersState) => void
  initialFilters?: Partial<JobFiltersState>
}

const defaultFilters: JobFiltersState = {
  search: '',
  jobType: [],
  remote: null,
  experienceLevel: [],
  salaryMin: 0,
  salaryMax: 250000,
}

export function JobFilters({ onFilterChange, initialFilters = {} }: JobFiltersProps) {
  const [filters, setFilters] = useState<JobFiltersState>({
    ...defaultFilters,
    ...initialFilters,
  })

  const handleFilterChange = (key: keyof JobFiltersState, value: any) => {
    const newFilters = { ...filters, [key]: value }
    setFilters(newFilters)
    onFilterChange(newFilters)
  }

  const handleCheckboxChange = (key: 'jobType' | 'experienceLevel', value: string) => {
    const currentValues = filters[key] as string[]
    const newValues = currentValues.includes(value)
      ? currentValues.filter((v) => v !== value)
      : [...currentValues, value]
    handleFilterChange(key, newValues)
  }

  const clearFilters = () => {
    setFilters(defaultFilters)
    onFilterChange(defaultFilters)
  }

  const hasActiveFilters =
    filters.search !== '' ||
    filters.jobType.length > 0 ||
    filters.remote !== null ||
    filters.experienceLevel.length > 0 ||
    filters.salaryMin !== 0 ||
    filters.salaryMax !== 250000

  return (
    <aside className="w-full lg:w-[280px] bg-white rounded-xl border border-gray-200 shadow-sm p-5">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-gray-900">Filters</h2>
        {hasActiveFilters && (
          <button
            onClick={clearFilters}
            className="px-4 py-2 bg-black text-white text-sm font-medium rounded-md hover:bg-gray-800 transition-colors"
          >
            Clear Filters
          </button>
        )}
      </div>

      {/* Search Input */}
      <div className="mb-6">
        <label htmlFor="search" className="block text-sm font-medium text-gray-900 mb-2">
          Search
        </label>
        <div className="relative">
          <input
            id="search"
            type="text"
            placeholder="Search jobs, companies..."
            value={filters.search}
            onChange={(e) => handleFilterChange('search', e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
          />
          <svg
            className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </div>
      </div>

      {/* Remote Filter */}
      <div className="mb-6">
        <h3 className="text-sm font-semibold text-gray-900 mb-3">Work Location</h3>
        <div className="space-y-2">
          <label className="flex items-center cursor-pointer">
            <input
              type="radio"
              name="remote"
              checked={filters.remote === null}
              onChange={() => handleFilterChange('remote', null)}
              className="w-4 h-4 text-green-600 border-gray-300 focus:ring-green-500"
            />
            <span className="ml-2 text-sm text-gray-700">All</span>
          </label>
          <label className="flex items-center cursor-pointer">
            <input
              type="radio"
              name="remote"
              checked={filters.remote === true}
              onChange={() => handleFilterChange('remote', true)}
              className="w-4 h-4 text-green-600 border-gray-300 focus:ring-green-500"
            />
            <span className="ml-2 text-sm text-gray-700">Remote Only</span>
          </label>
          <label className="flex items-center cursor-pointer">
            <input
              type="radio"
              name="remote"
              checked={filters.remote === false}
              onChange={() => handleFilterChange('remote', false)}
              className="w-4 h-4 text-green-600 border-gray-300 focus:ring-green-500"
            />
            <span className="ml-2 text-sm text-gray-700">On-site Only</span>
          </label>
        </div>
      </div>

      {/* Job Type */}
      <div className="mb-6">
        <h3 className="text-sm font-semibold text-gray-900 mb-3">Employment Type</h3>
        <div className="space-y-2">
          {['Full-time', 'Part-time', 'Contract', 'Freelance', 'Internship'].map((type) => (
            <label key={type} className="flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={filters.jobType.includes(type)}
                onChange={() => handleCheckboxChange('jobType', type)}
                className="w-[18px] h-[18px] text-green-600 border-gray-300 rounded focus:ring-green-500"
              />
              <span className="ml-2 text-sm text-gray-700">{type}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Category */}
      <div className="mb-6">
        <h3 className="text-sm font-semibold text-gray-900 mb-3">Category</h3>
        <div className="space-y-2">
          {['Machine Learning', 'Data Science', 'AI Research', 'AI Training', 'Computer Vision'].map((level) => (
            <label key={level} className="flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={filters.experienceLevel.includes(level)}
                onChange={() => handleCheckboxChange('experienceLevel', level)}
                className="w-[18px] h-[18px] text-green-600 border-gray-300 rounded focus:ring-green-500"
              />
              <span className="ml-2 text-sm text-gray-700">{level}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Salary Range */}
      <div className="mb-6">
        <h3 className="text-sm font-semibold text-gray-900 mb-3">Salary Range</h3>
        <div className="flex items-center gap-3 mb-3">
          <div className="px-3 py-1.5 bg-gray-600 text-white text-xs font-medium rounded-md">
            ${(filters.salaryMin / 1000).toFixed(0)}k
          </div>
          <span className="text-gray-400">-</span>
          <div className="px-3 py-1.5 bg-gray-600 text-white text-xs font-medium rounded-md">
            ${(filters.salaryMax / 1000).toFixed(0)}k
          </div>
        </div>
        <div className="space-y-3">
          <div>
            <label htmlFor="salaryMin" className="block text-xs text-gray-600 mb-1">
              Min
            </label>
            <input
              id="salaryMin"
              type="range"
              min="0"
              max="250000"
              step="5000"
              value={filters.salaryMin}
              onChange={(e) => handleFilterChange('salaryMin', parseInt(e.target.value))}
              className="w-full h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-green-500 [&::-webkit-slider-thumb]:shadow-sm [&::-moz-range-thumb]:w-4 [&::-moz-range-thumb]:h-4 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-white [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-green-500 [&::-moz-range-thumb]:shadow-sm"
            />
          </div>
          <div>
            <label htmlFor="salaryMax" className="block text-xs text-gray-600 mb-1">
              Max
            </label>
            <input
              id="salaryMax"
              type="range"
              min="0"
              max="250000"
              step="5000"
              value={filters.salaryMax}
              onChange={(e) => handleFilterChange('salaryMax', parseInt(e.target.value))}
              className="w-full h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-green-500 [&::-webkit-slider-thumb]:shadow-sm [&::-moz-range-thumb]:w-4 [&::-moz-range-thumb]:h-4 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-white [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-green-500 [&::-moz-range-thumb]:shadow-sm"
            />
          </div>
        </div>
      </div>
    </aside>
  )
}
