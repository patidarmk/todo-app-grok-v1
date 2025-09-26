import { Todo } from '@/data/todos';
import TodoItem from './TodoItem';
import AddTodo from './AddTodo';

interface TodoListProps {
  todos: Todo[];
  onAdd: (text: string) => void;
  onToggle: (id: string) => void;
  onEdit: (id: string, newText: string) => void;
  onDelete: (id: string) => void;
}

export default function TodoList({ todos, onAdd, onToggle, onEdit, onDelete }: TodoListProps) {
  const completedCount = todos.filter(todo => todo.completed).length;
  const totalCount = todos.length;

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-6 text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Your Todos</h2>
        <p className="text-gray-600">
          {completedCount} of {totalCount} completed
        </p>
      </div>
      <AddTodo onAdd={onAdd} />
      <div className="space-y-3">
        {todos.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No todos yet. Add one above!</p>
          </div>
        ) : (
          todos.map(todo => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggle={onToggle}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))
        )}
      </div>
    </div>
  );
}