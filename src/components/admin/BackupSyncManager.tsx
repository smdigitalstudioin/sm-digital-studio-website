import React, { useState } from 'react';
import { useSite } from '../../context/SiteContext';
import {
  Download,
  Upload,
  Copy,
  Check,
  RotateCcw,
  FileJson,
  AlertCircle,
  CheckCircle2,
  Server,
  Loader2,
} from 'lucide-react';

export const BackupSyncManager: React.FC = () => {
  const { exportAllData, importAllData, resetToDefaults, isSaving, lastSyncedAt } = useSite();
  const [jsonInput, setJsonInput] = useState('');
  const [copied, setCopied] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  const handleDownloadBackup = () => {
    const dataStr = exportAllData();
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
    a.href = url;
    a.download = `sm-digital-studio-database-backup-${timestamp}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    setStatusMessage({
      type: 'success',
      text: 'Database backup JSON downloaded successfully! This file can be restored anytime on any device.',
    });
  };

  const handleCopyJson = () => {
    const dataStr = exportAllData();
    navigator.clipboard.writeText(dataStr);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
    setStatusMessage({
      type: 'success',
      text: 'Complete database snapshot JSON copied to clipboard!',
    });
  };

  const handleImportJson = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMessage(null);

    if (!jsonInput.trim()) {
      setStatusMessage({
        type: 'error',
        text: 'Please paste your backup JSON before importing.',
      });
      return;
    }

    try {
      setIsProcessing(true);
      const res = await importAllData(jsonInput.trim());
      if (res && res.success) {
        setStatusMessage({
          type: 'success',
          text: 'All data successfully written to the production database and broadcasted!',
        });
        setJsonInput('');
      } else {
        setStatusMessage({
          type: 'error',
          text: `Import failed: ${res?.message || 'Invalid format'}`,
        });
      }
    } catch (err: any) {
      setStatusMessage({
        type: 'error',
        text: `Import error: ${err.message}`,
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (event) => {
      const content = event.target?.result as string;
      if (content) {
        setJsonInput(content);
        try {
          setIsProcessing(true);
          const res = await importAllData(content);
          if (res && res.success) {
            setStatusMessage({
              type: 'success',
              text: `Backup file "${file.name}" imported into production database successfully!`,
            });
          } else {
            setStatusMessage({
              type: 'error',
              text: `Import failed: ${res?.message || 'Invalid payload'}`,
            });
          }
        } catch (err: any) {
          setStatusMessage({
            type: 'error',
            text: `Import error: ${err.message}`,
          });
        } finally {
          setIsProcessing(false);
        }
      }
    };
    reader.readAsText(file);
  };

  const handleResetToSeedDefaults = async () => {
    if (confirm('WARNING: Are you sure you want to reset all site database tables back to default studio seed content?')) {
      try {
        setIsProcessing(true);
        await resetToDefaults();
        setStatusMessage({
          type: 'success',
          text: 'Database successfully reset to official factory defaults.',
        });
      } catch (err: any) {
        setStatusMessage({
          type: 'error',
          text: `Reset error: ${err.message}`,
        });
      } finally {
        setIsProcessing(false);
      }
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Header Card */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-indigo-100 text-indigo-700 text-xs font-bold uppercase tracking-wider flex items-center gap-1.5">
              <Server className="w-3.5 h-3.5" />
              <span>Production Database Sync</span>
            </span>
            {lastSyncedAt && (
              <span className="text-xs font-bold text-slate-400">Last Synced: {lastSyncedAt}</span>
            )}
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-slate-900">
            Database Backup & Sync Hub
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 max-w-2xl leading-relaxed">
            Export a full JSON snapshot of your central database or import and restore changes. All data updates here immediately synchronize across all devices.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleCopyJson}
            className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs flex items-center gap-2 transition-all"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? 'JSON Copied!' : 'Copy DB Snapshot'}</span>
          </button>

          <button
            type="button"
            onClick={handleDownloadBackup}
            className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-lg shadow-indigo-500/20 flex items-center gap-2 transition-all hover:scale-105"
          >
            <Download className="w-4 h-4" />
            <span>Download Backup (.json)</span>
          </button>
        </div>
      </div>

      {statusMessage && (
        <div
          className={`p-4 rounded-2xl border text-xs font-bold flex items-center gap-2.5 ${
            statusMessage.type === 'success'
              ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
              : 'bg-red-50 border-red-200 text-red-800'
          }`}
        >
          {statusMessage.type === 'success' ? (
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          ) : (
            <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
          )}
          <span>{statusMessage.text}</span>
        </div>
      )}

      {/* Grid: Export on left, Import on right */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Export Box */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-5">
          <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
            <div className="w-10 h-10 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold">
              <Download className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold font-heading text-slate-900">
                1. Central Database Export
              </h3>
              <p className="text-xs text-slate-500">
                Download or copy all centralized projects, services, pricing, and settings.
              </p>
            </div>
          </div>

          <p className="text-xs text-slate-600 leading-relaxed">
            All changes made by any administrator are stored persistently on the studio backend server. You can download a complete backup at any time.
          </p>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
            <span className="text-[11px] font-bold text-slate-700 uppercase tracking-wider block">
              Database Maintenance
            </span>
            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={handleDownloadBackup}
                className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold flex items-center gap-2 shadow-sm transition-all"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Save Database File (.json)</span>
              </button>

              <button
                type="button"
                onClick={handleResetToSeedDefaults}
                disabled={isProcessing}
                className="px-4 py-2.5 rounded-xl bg-red-50 hover:bg-red-100 text-red-700 text-xs font-bold flex items-center gap-2 transition-colors border border-red-200"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset Database to Defaults</span>
              </button>
            </div>
          </div>
        </div>

        {/* Import Box */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-5">
          <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
            <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
              <Upload className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold font-heading text-slate-900">
                2. Import / Restore to Production DB
              </h3>
              <p className="text-xs text-slate-500">
                Paste JSON or upload a saved backup file to overwrite central database.
              </p>
            </div>
          </div>

          <form onSubmit={handleImportJson} className="space-y-4">
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1.5">
                Paste Backup JSON Code:
              </label>
              <textarea
                rows={5}
                value={jsonInput}
                onChange={(e) => setJsonInput(e.target.value)}
                placeholder='Paste your copied site JSON here (e.g. { "siteSettings": { ... }, "projects": [ ... ] })'
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 font-mono text-[11px] text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <label className="cursor-pointer px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold flex items-center gap-2 transition-colors">
                <FileJson className="w-4 h-4 text-slate-500" />
                <span>Upload .json File</span>
                <input
                  type="file"
                  accept=".json,application/json"
                  onChange={handleFileUpload}
                  disabled={isProcessing}
                  className="hidden"
                />
              </label>

              <button
                type="submit"
                disabled={isProcessing}
                className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md shadow-emerald-500/20 flex items-center gap-2 transition-all hover:scale-105 disabled:opacity-50"
              >
                {isProcessing ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Writing to Database...</span>
                  </>
                ) : (
                  <>
                    <Upload className="w-4 h-4" />
                    <span>Import to Server Database</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
