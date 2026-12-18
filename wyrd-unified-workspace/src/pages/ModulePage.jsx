
import { useState, useEffect, useRef } from 'react';

import {
  Link,
  useLocation,
  useOutletContext,
  Navigate,
  useNavigate,
  useSearchParams,
} from 'react-router-dom';

import {
  Search,
  ArrowUpRight,
  FolderOpen,
} from 'lucide-react';

import Card from '../components/Card';
import EmptyState from '../components/EmptyState';
import ResponsibilityTag from '../components/ResponsibilityTag';

import { moduleConfig } from '../data/modules';
import { getClient } from '../data/workspace';

const filters = [
  { value: 'all', label: 'All records' },
  { value: 'waiting-on-us', label: 'Waiting on us' },
  { value: 'waiting-on-client', label: 'Waiting on client' },
  { value: 'in-progress', label: 'In progress' },
  { value: 'completed', label: 'Completed' },
];

const summary = [
  {
    label: 'Total records',
    value: 'all',
    tone: 'neutral',
  },
  {
    label: 'Waiting on us',
    value: 'waiting-on-us',
    tone: 'us',
  },
  {
    label: 'Waiting on client',
    value: 'waiting-on-client',
    tone: 'client',
  },
  {
    label: 'In progress',
    value: 'in-progress',
    tone: 'progress',
  },
  {
    label: 'Completed',
    value: 'completed',
    tone: 'forest',
  },
];

function ModuleContent({ config }) {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const selectedRecordId = searchParams.get('record');
  const selectedRecordRef = useRef(null);

  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');

  const records = config.records;

  const filtered = records.filter((record) => {
    const client = getClient(record.clientId);

    const matchesSearch = [
      record.id,
      record.title,
      record.task,
      record.owner,
      record.candidate,
      client?.name,
    ]
      .join(' ')
      .toLowerCase()
      .includes(search.trim().toLowerCase());

    const matchesFilter =
      filter === 'all' || record.status === filter;

    return matchesSearch && matchesFilter;
  });

  const selectedRecordVisible = filtered.some(
    (record) => String(record.id) === selectedRecordId
  );

  useEffect(() => {
    if (!selectedRecordId || !selectedRecordVisible) return;

    selectedRecordRef.current?.scrollIntoView({
      behavior: window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches
        ? 'auto'
        : 'smooth',
      block: 'center',
      inline: 'nearest',
    });
  }, [selectedRecordId, selectedRecordVisible]);

  function openClient(event, record) {
    if (
      event.target.closest('a, button, input, select')
    ) {
      return;
    }

    if (window.getSelection()?.toString()) {
      return;
    }

    navigate(`/clients/${record.clientId}`);
  }

  return (
    <div className="workspace-page module-page">
      <header className="page-header">
        <span className="page-eyebrow">
          {config.eyebrow}
        </span>

        <h1>{config.title}</h1>

        <p>{config.description}</p>
      </header>

      <div className="module-summary-grid">
        {summary.map((item) => {
          const count = records.filter(
            (record) =>
              item.value === 'all' ||
              record.status === item.value
          ).length;

          return (
            <button
              key={item.value}
              type="button"
              aria-pressed={filter === item.value}
              className={`card module-summary module-summary--${item.tone} ${
                filter === item.value
                  ? 'module-summary--active'
                  : ''
              }`}
              onClick={() => setFilter(item.value)}
            >
              <span>{item.label}</span>

              <strong>{count}</strong>
            </button>
          );
        })}
      </div>

      <div className="section-heading">
        <h2>All {config.title.toLowerCase()}</h2>

        <span className="section-meta">
          {filtered.length} of {records.length} records
        </span>
      </div>

      <Card className="module-table-card">
        <div className="module-toolbar">
          <div className="client-search">
            <Search size={17} aria-hidden="true" />

            <input
              type="search"
              placeholder={`Search ${config.title.toLowerCase()}...`}
              aria-label={`Search ${config.title.toLowerCase()}`}
              value={search}
              onChange={(event) =>
                setSearch(event.target.value)
              }
            />
          </div>
        </div>

        <div
          className="attention-filters"
          aria-label="Filter records"
        >
          {filters.map((item) => (
            <button
              key={item.value}
              type="button"
              aria-pressed={filter === item.value}
              className={`attention-filter ${
                filter === item.value
                  ? 'attention-filter--active'
                  : ''
              }`}
              onClick={() => setFilter(item.value)}
            >
              {item.label}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <EmptyState
            icon={FolderOpen}
            title="No matching records"
            description="Try another search or change the selected filter."
          />
        ) : (
          <div className="module-table-scroll">
            <table className="module-table">
              <thead>
                <tr>
                  <th scope="col">Name</th>

                  <th scope="col">Client</th>

                  {config.columns.map((column) => (
                    <th key={column.key} scope="col">
                      {column.label}
                    </th>
                  ))}

                  <th scope="col">Status</th>

                  <th scope="col">Open</th>
                </tr>
              </thead>

              <tbody>
                {filtered.map((record) => {
                  const client = getClient(record.clientId);

                  const isSelected =
                    selectedRecordId === String(record.id);

                  return (
                    <tr
                      key={record.id}
                      ref={
                        isSelected
                          ? selectedRecordRef
                          : null
                      }
                      className={`module-row--clickable ${
                        isSelected
                          ? 'module-row--selected'
                          : ''
                      }`}
                      onClick={(event) =>
                        openClient(event, record)
                      }
                    >
                      <td>
                        <span className="module-record-id">
                          {record.id}
                        </span>

                        <Link
                          className="module-record-title"
                          to={`/clients/${record.clientId}`}
                        >
                          {record.title}
                        </Link>

                        <span className="module-record-task">
                          {record.task}
                        </span>
                      </td>

                      <td>
                        {client?.name || '—'}
                      </td>

                      {config.columns.map((column) => {
                        const value = record[column.key];

                        return (
                          <td key={column.key}>
                            {value == null
                              ? '—'
                              : column.format
                                ? column.format(value)
                                : value}
                          </td>
                        );
                      })}

                      <td>
                        <ResponsibilityTag
                          status={record.status}
                        />
                      </td>

                      <td>
                        <Link
                          className="module-open-link"
                          to={`/clients/${record.clientId}`}
                          aria-label={`Open ${client?.name || 'client'} workspace`}
                        >
                          <ArrowUpRight
                            size={17}
                            aria-hidden="true"
                          />
                        </Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
}

export default function ModulePage() {
  const { pathname, search } = useLocation();
  const { role } = useOutletContext();

  const moduleId = pathname.split('/')[1];
  const config = moduleConfig[moduleId];

  if (!config) {
    return <Navigate to="/" replace />;
  }

  if (role !== 'manager' && moduleId !== 'projects') {
    return <Navigate to="/" replace />;
  }

  return (
    <ModuleContent
      key={`${moduleId}-${search}`}
      config={config}
    />
  );
}
