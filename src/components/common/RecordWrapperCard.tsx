import React from 'react';
import { Link } from 'react-router-dom';
import Card from './Card';
import { Beef } from 'lucide-react';

interface RecordWrapperCardProps {
  animalId: string;
  animalName: string;
  children: React.ReactNode;
}

const RecordWrapperCard: React.FC<RecordWrapperCardProps> = ({ animalId, animalName, children }) => {
  return (
    <Card>
      <Link to={`/animals/${animalId}`} className="flex items-center mb-2 text-sm font-semibold text-blue-600 hover:underline">
        <Beef size={16} className="mr-2" />
        {animalName}
      </Link>
      <div className="pl-2 border-l-2 border-gray-200">
        {children}
      </div>
    </Card>
  );
};

export default RecordWrapperCard;