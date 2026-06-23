import { BackupRestoreTab } from "../components/settings/BackupRestoreTab";

export default function BackupRestorePage() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-gray-800 mb-2">
        Backup &amp; Restore
      </h1>
      <p className="text-gray-500 text-sm mb-6">
        Keep your school data safe by exporting backups and restoring when
        needed.
      </p>
      <BackupRestoreTab />
    </div>
  );
}
