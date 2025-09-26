import { useState } from 'react';
import { Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { showSuccess, showError } from '@/utils/toast';

interface AddTodoProps {
  onAdd: (text: string) => void;
}

export default function AddTodo({ onAdd }: AddTodoProps) {
  const [text, setText] = useState('');

  const handleAdd = () => {
    if (text.trim() === '') {
      showError('Please enter a todo item');
      return;
    }
    onAdd(text.trim());
    setText('');
    showSuccess('Todo added successfully');
  };

  return (
    <Card className="p-4 mb-6 bg-white/80 backdrop-blur-sm border border-gray-200/50 shadow-sm">
      <div className="flex space-x-2">
        <Input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Add a new todo..."
          onKeyDown={(e) => {
            if (e.key === 'Enter') handleAdd();
          }}
          className="flex-1"
        />
        <Button onClick={handleAdd} className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
          <Plus className="h-4 w-4 mr-2" />
          Add
        </Button>
      </div>
    </Card>
  );
}