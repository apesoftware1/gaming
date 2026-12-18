import { StaffPagination } from '../StaffPagination';
import { StaffTeamRow } from './StaffTeamRow';
import { StaffTeamDetail } from './StaffTeamDetail';

/**
 * The team rows, their paging and the selected team's detail panel. The detail re-reads the team
 * from the backend, so it is addressed by `id` rather than by the list's display `reference`.
 */
export const StaffTeamList = ({
  rows,
  meta,
  page,
  selected,
  onSelect,
  onPageChange,
  onEdit,
  onChanged,
  onClose,
}) => (
  <>
    <div className="space-y-3">
      {rows.map((team) => (
        <StaffTeamRow
          key={team.id}
          team={team}
          isSelected={team.id === selected?.id}
          onSelect={() => onSelect(team.id)}
        />
      ))}
    </div>

    <StaffPagination page={meta.page ?? page} totalPages={meta.totalPages} onPageChange={onPageChange} />

    {selected && (
      <StaffTeamDetail
        teamId={selected.id}
        onEdit={onEdit}
        onChanged={onChanged}
        onClose={onClose}
      />
    )}
  </>
);
