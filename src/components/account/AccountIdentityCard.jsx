import { CalendarDays, Gamepad2, Phone, ShieldCheck, UserRound } from 'lucide-react';

const ROLE_LABELS = { CUSTOMER: 'Customer', STAFF: 'Staff', ADMIN: 'Administrator' };
const STATUS_LABELS = { ACTIVE: 'Active', SUSPENDED: 'Suspended' };

const formatDate = (value) => {
  if (!value) return null;
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime())
    ? null
    : parsed.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });
};

const Detail = ({ icon: Icon, label, value }) => (
  <div className="flex items-center gap-3 min-w-0">
    <Icon className="w-4 h-4 text-[#E10600] shrink-0" />
    <div className="min-w-0">
      <p className="text-[10px] font-heading font-bold text-gray-500 uppercase tracking-wider">
        {label}
      </p>
      <p className="text-sm text-white truncate">{value}</p>
    </div>
  </div>
);

/** Read-only view of the profile the backend returned — never a locally assembled copy. */
export const AccountIdentityCard = ({ profile }) => {
  const memberSince = formatDate(profile.createdAt);

  return (
    <section className="bg-[#171717]/60 rounded-2xl border border-white/10 p-5 sm:p-6 space-y-5">
      <header className="flex items-center gap-3 min-w-0">
        <span className="w-11 h-11 rounded-xl bg-[#E10600]/15 border border-[#E10600]/40 flex items-center justify-center shrink-0">
          <UserRound className="w-5 h-5 text-[#E10600]" />
        </span>
        <div className="min-w-0">
          <h2 className="font-heading font-extrabold text-lg text-white truncate">
            {profile.displayName}
          </h2>
          <p className="text-xs text-gray-400 truncate">{profile.email}</p>
        </div>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Detail icon={Phone} label="Phone" value={profile.phone ?? 'Not provided'} />
        <Detail
          icon={Gamepad2}
          label="Gaming username"
          value={profile.gamingUsername ?? 'Not set'}
        />
        <Detail icon={ShieldCheck} label="Role" value={ROLE_LABELS[profile.role] ?? profile.role} />
        <Detail
          icon={ShieldCheck}
          label="Status"
          value={STATUS_LABELS[profile.status] ?? profile.status}
        />
        {memberSince && <Detail icon={CalendarDays} label="Member since" value={memberSince} />}
      </div>
    </section>
  );
};
