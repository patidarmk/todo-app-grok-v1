export interface Todo {
  id: string;
  text: string;
  completed: boolean;
  createdAt: string;
  updatedAt: string;
}

export const initialTodos: Todo[] = [
  {
    id: '1',
    text: 'Complete project proposal for Q4 marketing campaign',
    completed: false,
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-01-15T10:00:00Z',
  },
  {
    id: '2',
    text: 'Schedule team meeting to discuss new design guidelines',
    completed: true,
    createdAt: '2024-01-14T14:30:00Z',
    updatedAt: '2024-01-16T09:15:00Z',
  },
  {
    id: '3',
    text: 'Review and update client documentation for API integration',
    completed: false,
    createdAt: '2024-01-13T16:45:00Z',
    updatedAt: '2024-01-13T16:45:00Z',
  },
  {
    id: '4',
    text: 'Prepare presentation slides for quarterly review meeting',
    completed: false,
    createdAt: '2024-01-12T11:20:00Z',
    updatedAt: '2024-01-12T11:20:00Z',
  },
  {
    id: '5',
    text: 'Organize workspace and archive old project files',
    completed: true,
    createdAt: '2024-01-11T08:00:00Z',
    updatedAt: '2024-01-17T13:45:00Z',
  },
  {
    id: '6',
    text: 'Research new tools for improving development workflow',
    completed: false,
    createdAt: '2024-01-10T15:30:00Z',
    updatedAt: '2024-01-10T15:30:00Z',
  },
  {
    id: '7',
    text: 'Update personal portfolio with recent achievements',
    completed: false,
    createdAt: '2024-01-09T12:00:00Z',
    updatedAt: '2024-01-09T12:00:00Z',
  },
  {
    id: '8',
    text: 'Plan weekend hiking trip with detailed itinerary',
    completed: false,
    createdAt: '2024-01-08T17:15:00Z',
    updatedAt: '2024-01-08T17:15:00Z',
  },
];