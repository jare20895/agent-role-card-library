import { useMemo, useState } from "react";
import { ROLE_CARDS, TASK_FILTERS } from "./data/roles";
import { filterRoles, selectRole } from "./lib/roles";
import "./styles.css";

function App() {
  const [taskFilter, setTaskFilter] = useState<string>("all");
  const [selectedRoleId, setSelectedRoleId] = useState<string | null>(ROLE_CARDS[0]?.id ?? null);

  const visibleRoles = useMemo(() => filterRoles(taskFilter), [taskFilter]);
  const selectedRole = useMemo(() => selectRole(selectedRoleId, visibleRoles), [selectedRoleId, visibleRoles]);

  return (
    <main className="page-shell">
      <section className="hero-card">
        <p className="eyebrow">Agent Pattern Library</p>
        <h1>Reusable role cards for specialist AI agents.</h1>
        <p className="hero-copy">
          Browse a small catalog of agent roles, filter by task type, and inspect a detail panel with goals, strengths,
          risks, expected inputs and outputs, plus a prompt starter for each role.
        </p>
      </section>

      <section className="filter-bar" aria-label="Task filters">
        {TASK_FILTERS.map((filter) => (
          <button
            key={filter.value}
            type="button"
            className={filter.value === taskFilter ? "filter-pill active" : "filter-pill"}
            onClick={() => {
              setTaskFilter(filter.value);
              setSelectedRoleId(null);
            }}
          >
            {filter.label}
          </button>
        ))}
      </section>

      <section className="grid-layout">
        <article className="card-panel">
          <div className="panel-heading">
            <h2>Role Cards</h2>
            <p>{visibleRoles.length} visible</p>
          </div>
          {visibleRoles.length === 0 ? (
            <div className="empty-state">
              <p>No role cards match the current filter.</p>
              <p>Reset to `All Roles` to browse the full library.</p>
            </div>
          ) : (
            <div className="role-grid">
              {visibleRoles.map((role) => (
                <button
                  key={role.id}
                  type="button"
                  className={role.id === selectedRole?.id ? "role-card selected" : "role-card"}
                  onClick={() => setSelectedRoleId(role.id)}
                >
                  <span className="task-chip">{role.taskType}</span>
                  <h3>{role.name}</h3>
                  <p>{role.tagline}</p>
                </button>
              ))}
            </div>
          )}
        </article>

        <article className="detail-panel">
          <div className="panel-heading">
            <h2>Role Detail</h2>
            <p>{selectedRole ? selectedRole.name : "No role selected"}</p>
          </div>
          {selectedRole ? (
            <div className="detail-stack">
              <section>
                <h3>Goal</h3>
                <p>{selectedRole.goal}</p>
              </section>
              <section>
                <h3>Strengths</h3>
                <ul>
                  {selectedRole.strengths.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>
              <section>
                <h3>Risks</h3>
                <ul>
                  {selectedRole.risks.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>
              <section className="split-grid">
                <div>
                  <h3>Inputs</h3>
                  <ul>
                    {selectedRole.inputs.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3>Outputs</h3>
                  <ul>
                    {selectedRole.outputs.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </section>
              <section>
                <h3>Prompt Starter</h3>
                <pre>{selectedRole.promptStarter}</pre>
              </section>
            </div>
          ) : (
            <div className="empty-state">
              <p>Select a role card to inspect its full operating shape.</p>
            </div>
          )}
        </article>
      </section>
    </main>
  );
}

export default App;
