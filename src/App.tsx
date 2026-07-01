import { useLifeOS } from './hooks/useLifeOS';
import { Header } from './components/Header';
import { DomainCard } from './components/DomainCard';
import { BossFightPanel } from './components/BossFightPanel';
import { ToastStack } from './components/ToastStack';

export default function App() {
  const {
    state,
    overallXp,
    levelUps,
    dismissLevelUp,
    toggleQuest,
    addQuest,
    removeQuest,
    addBossFight,
    removeBossFight,
    toggleBossFight,
  } = useLifeOS();

  return (
    <div className="mx-auto min-h-full w-full max-w-5xl px-4 py-6 sm:px-6 sm:py-8">
      <ToastStack toasts={levelUps} onDismiss={dismissLevelUp} />

      <Header overallXp={overallXp} />

      <main className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
        {state.domains.map((domain) => (
          <DomainCard
            key={domain.id}
            domain={domain}
            onToggleQuest={toggleQuest}
            onRemoveQuest={removeQuest}
            onAddQuest={addQuest}
          />
        ))}
      </main>

      <div className="mt-6">
        <BossFightPanel
          bossFights={state.bossFights}
          onToggle={toggleBossFight}
          onRemove={removeBossFight}
          onAdd={addBossFight}
        />
      </div>

      <footer className="stat mt-8 pb-4 text-center text-[11px] text-muted/70">
        LIFE OS · SAVED LOCALLY IN YOUR BROWSER · DAILY QUESTS RESET AT MIDNIGHT
      </footer>
    </div>
  );
}
