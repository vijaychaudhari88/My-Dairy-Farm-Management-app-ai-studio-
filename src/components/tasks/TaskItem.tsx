import React from 'react';
import { Link } from 'react-router-dom';
import { Task } from '../../types';
import { useTranslation } from '../../hooks/useTranslation';
import { formatDate } from '../../utils/formatters';
import { Bell, Calendar, Check } from 'lucide-react';
import { useData } from '../../contexts/DataContext';

interface TaskItemProps {
  task: Task;
  onStatusChange: (taskId: string, newStatus: 'pending' | 'completed') => void;
}

const TaskItem: React.FC<TaskItemProps> = ({ task, onStatusChange }) => {
  const { t } = useTranslation();
  const { animals } = useData();
  const animalName = task.animalId ? animals.find(a => a.id === task.animalId)?.name : null;
  const isOverdue = new Date(task.dueDate) < new Date() && task.status === 'pending';

  const taskTypeLabels: { [key in Task['type']]: string } = {
    'Pregnancy Check': t('Pregnancy Check'),
    'Calving Due': t('Calving Due'),
    'Custom': t('custom'),
  };

  const handleCheckboxChange = () => {
    onStatusChange(task.id, task.status === 'pending' ? 'completed' : 'pending');
  };

  return (
    <div className={`p-3 flex items-center gap-3 bg-white dark:bg-gray-800 rounded-lg shadow-sm border ${task.status === 'completed' ? 'border-transparent opacity-60' : isOverdue ? 'border-red-500/50' : 'dark:border-gray-700'}`}>
      <div className="flex-shrink-0">
        <input
          type="checkbox"
          checked={task.status === 'completed'}
          onChange={handleCheckboxChange}
          className="h-5 w-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
        />
      </div>
      <div className="flex-1">
        <p className={`font-semibold text-gray-800 dark:text-gray-100 ${task.status === 'completed' ? 'line-through' : ''}`}>
          {task.title}
        </p>
        <div className="flex items-center gap-4 text-xs text-gray-500 dark:text-gray-400 mt-1">
          <div className="flex items-center gap-1">
            <Calendar size={12} className={isOverdue ? 'text-red-500' : ''} />
            <span className={isOverdue ? 'font-bold text-red-500' : ''}>{formatDate(task.dueDate)}</span>
          </div>
          {animalName && (
            <Link to={`/animals/${task.animalId}`} className="flex items-center gap-1 text-blue-600 dark:text-blue-400 hover:underline">
              <span>{animalName}</span>
            </Link>
          )}
        </div>
      </div>
      <div className="flex-shrink-0">
        <span className={`px-2 py-1 text-xs font-medium rounded-full ${
            task.source === 'system' ? 'bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200' : 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200'
        }`}>
            {taskTypeLabels[task.type]}
        </span>
      </div>
    </div>
  );
};

export default TaskItem;
