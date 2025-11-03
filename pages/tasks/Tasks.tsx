import React, { useState, useMemo } from 'react';
import PageLayout from '../../components/layout/PageLayout';
import { useTranslation } from '../../hooks/useTranslation';
import { useData } from '../../contexts/DataContext';
import VirtualizedList from '../../components/common/VirtualizedList';
import TaskItem from '../../components/tasks/TaskItem';
import { Bell, PlusCircle } from 'lucide-react';
import Button from '../../components/common/Button';
import AddTaskModal from '../../components/tasks/AddTaskModal';

type TaskFilter = 'upcoming' | 'overdue' | 'completed';

const FilterButton: React.FC<{
  label: string;
  count: number;
  isActive: boolean;
  onClick: () => void;
}> = ({ label, count, isActive, onClick }) => (
    <button
        onClick={onClick}
        className={`flex-1 p-3 text-sm font-semibold border-b-2 transition-colors flex justify-center items-center gap-2 ${
            isActive
                ? 'border-primary text-primary'
                : 'border-transparent text-muted-foreground hover:text-foreground'
        }`}
    >
        {label}
        <span className={`px-2 py-0.5 rounded-full text-xs ${isActive ? 'bg-primary/10' : 'bg-secondary'}`}>{count}</span>
    </button>
);

export default function Tasks() {
  const { t } = useTranslation();
  const { tasks, updateRecord } = useData();
  const [activeFilter, setActiveFilter] = useState<TaskFilter>('upcoming');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleTaskStatusChange = (taskId: string, newStatus: 'pending' | 'completed') => {
    const task = tasks.find(t => t.id === taskId);
    if (task) {
      updateRecord('tasks', { ...task, status: newStatus });
    }
  };

  const { upcoming, overdue, completed } = useMemo(() => {
    const today = new Date().toISOString().split('T')[0];
    const pending = tasks.filter(t => t.status === 'pending');
    
    return {
      upcoming: pending.filter(t => t.dueDate >= today).sort((a,b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime()),
      overdue: pending.filter(t => t.dueDate < today).sort((a,b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime()),
      completed: tasks.filter(t => t.status === 'completed').sort((a,b) => new Date(b.dueDate).getTime() - new Date(a.dueDate).getTime()),
    };
  }, [tasks]);

  const filteredTasks = {
    upcoming,
    overdue,
    completed,
  }[activeFilter];

  return (
    <PageLayout title={t('tasksReminders')}>
        <div className="flex justify-end my-4">
            <Button onClick={() => setIsModalOpen(true)} icon={<PlusCircle size={16}/>}>
                {t('addCustomTask')}
            </Button>
        </div>

        <div className="border-b border-t border-border -mx-4 bg-card">
            <div className="flex">
                <FilterButton label={t('upcoming')} count={upcoming.length} isActive={activeFilter === 'upcoming'} onClick={() => setActiveFilter('upcoming')} />
                <FilterButton label={t('overdue')} count={overdue.length} isActive={activeFilter === 'overdue'} onClick={() => setActiveFilter('overdue')} />
                <FilterButton label={t('completed')} count={completed.length} isActive={activeFilter === 'completed'} onClick={() => setActiveFilter('completed')} />
            </div>
        </div>

      <div className="flex-1 mt-4 min-h-0">
        {filteredTasks.length > 0 ? (
          <VirtualizedList
            items={filteredTasks}
            itemHeight={76}
            renderItem={(task) => (
              <div className="px-0.5 py-2">
                <TaskItem task={task} onStatusChange={handleTaskStatusChange} />
              </div>
            )}
          />
        ) : (
          <div className="text-center py-16">
            <Bell size={48} className="mx-auto text-muted-foreground" />
            <h2 className="mt-4 text-xl font-semibold text-foreground/90">{t('noTasksTitle')}</h2>
            <p className="text-muted-foreground mt-2">{t('noTasksMessage')}</p>
          </div>
        )}
      </div>
      <AddTaskModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </PageLayout>
  );
}
