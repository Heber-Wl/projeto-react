
interface iTodoItemProps {
    id: string;
    label: string;
    complete: boolean;
    onRemove(): void;
    onComplete(): void;
}

export const TodoItem = ({id, label, complete, onComplete, onRemove}: iTodoItemProps) => {
    
    return (
        <div>
            <li key={id}>
            {label}
            {complete ? 'Concluido' : ''}
            
            <button onClick={onComplete}>
              Concluir
            </button>
            <button onClick={onRemove}>
              Remover
            </button>
          </li> 
        </div>
    );
}